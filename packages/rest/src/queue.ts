import { setTimeout } from 'node:timers';
import { delay } from '@discordeno/utils';
import type { RestManager, SendRequestOptions } from './types.js';

export class Queue {
  /** The rest manager */
  rest: RestManager;
  /**
   * Amount of requests that are remaining.
   *
   * @default 1
   */
  remaining: number = 1;
  /**
   * Max requests for this queue.
   *
   * @default 1
   */
  max: number = 1;
  /**
   * The time in milliseconds that discord allows to make the max number of requests.
   *
   * @default 0
   */
  interval: number = 0;
  /** timer to reset to 0 */
  timeoutId: NodeJS.Timeout | undefined;
  /** The requests that are currently pending. */
  waiting: Array<(value: void | PromiseLike<void>) => void> = [];
  /** The requests that are currently pending. */
  pending: SendRequestOptions[] = [];
  /** Whether or not the waiting queue is already processing. */
  processing: boolean = false;
  /** Whether or not the pending queue is already processing. */
  processingPending: boolean = false;
  /** Whether the first request is pending. */
  firstRequest: boolean = false;
  /** The url that all the requests in this queue are sent to. */
  url: string;
  /** When requests started being made to determine when the interval will reset it. */
  frozenAt: number = 0;
  /**
   * The time in milliseconds to wait before deleting this queue if it is empty.
   *
   * @default 60000 (one minute)
   */
  deleteQueueDelay: number = 60000;
  /** The timeout for the deletion of this queue */
  deleteQueueTimeout?: NodeJS.Timeout;
  /**
   * The identifier for this request, may be the request authorization or fallback to the bot auth
   *
   * @remarks
   * This is used to identify this queue from the queue mapping of the rest manager.
   */
  identifier: string;

  constructor(rest: RestManager, options: QueueOptions) {
    this.rest = rest;
    this.url = options.url;
    this.identifier = options.identifier;

    if (options.interval) this.interval = options.interval;
    if (options.max) this.max = options.max;
    if (options.remaining) this.remaining = options.remaining;
    if (options.timeoutId) this.timeoutId = options.timeoutId;
    if (options.deleteQueueDelay) this.deleteQueueDelay = options.deleteQueueDelay;
  }

  /** Check if there is any remaining requests that are allowed. */
  isRequestAllowed(): boolean {
    return this.remaining > 0;
  }

  /** Pauses the execution until a request is allowed to be made, or until the given signal aborts. */
  async waitUntilRequestAvailable(signal?: AbortSignal): Promise<void> {
    return await new Promise(async (resolve) => {
      // If whatever amount of requests is left is more than the safety margin, allow the request
      if (this.isRequestAllowed()) {
        // this.remaining++;
        resolve();
      } else {
        const stopWaiting = () => {
          signal?.removeEventListener('abort', onAbort);
          resolve();
        };
        // A caller that gives up is taken back out of the queue right away, so its request and body aren't kept alive until the queue resumes.
        const onAbort = () => {
          const index = this.waiting.indexOf(stopWaiting);
          if (index !== -1) this.waiting.splice(index, 1);
          stopWaiting();
        };

        this.waiting.push(stopWaiting);
        signal?.addEventListener('abort', onAbort, { once: true });
        await this.processWaiting();
      }
    });
  }

  /** Process the queue of requests waiting to be handled. */
  async processWaiting(): Promise<void> {
    // If already processing, that loop will handle all waiting requests.
    if (this.processing) return;
    // Mark as processing so other loops don't start
    this.processing = true;

    while (this.waiting.length > 0) {
      this.rest.logger.debug(`[Queue] ${this.queueType} ${this.url} process waiting while loop ran.`);
      if (this.isRequestAllowed()) {
        // Resolve the next item in the queue
        this.waiting.shift()?.();
      } else {
        await delay(1000);
      }
    }

    // Mark as false so next pending request can be triggered by new loop.
    this.processing = false;
    // The waiting list can empty out without anything moving on to the pending one, when every request in it was cancelled, and nothing would
    // look at this queue again.
    this.cleanup();
  }

  /** Process the queue of all requests pending to be sent. */
  async processPending(): Promise<void> {
    // If already processing, that loop will handle all pending requests.
    if (this.processingPending || !this.pending.length) return;

    // Mark as processing so other loops don't start
    this.processingPending = true;

    while (this.pending.length > 0) {
      this.rest.logger.debug(`Queue ${this.queueType} ${this.url} process pending while loop ran with ${this.pending.length}.`);

      // Drop the requests whose caller gave up, they were rejected the moment their signal fired. This happens before anything is spent on
      // them: sending them would use up a rate limit slot and delay the requests that are still wanted, and fetch refuses them anyway.
      if (this.pending[0]?.requestBodyOptions?.signal?.aborted) {
        this.pending.shift();
        continue;
      }

      if (!this.firstRequest && !this.isRequestAllowed()) {
        const now = Date.now();
        const future = this.frozenAt + this.interval;
        await delay(future > now ? future - now : 1000);
        continue;
      }

      const request = this.pending[0];
      if (request) {
        const basicURL = request.simplifiedUrl ?? this.rest.simplifyUrl(request.route, request.method);

        // If this url is still rate limited, try again
        const urlResetIn = this.rest.checkRateLimits(basicURL, this.identifier);
        if (urlResetIn) await delay(urlResetIn);

        // IF A BUCKET EXISTS, CHECK THE BUCKET'S RATE LIMITS
        const bucketResetIn = request.bucketId ? this.rest.checkRateLimits(request.bucketId, this.identifier) : false;
        if (bucketResetIn) await delay(bucketResetIn);

        this.firstRequest = false;
        this.remaining--;

        if (this.remaining === 0 && this.interval !== 0) {
          this.timeoutId ??= setTimeout(() => {
            this.remaining = this.max;
            this.timeoutId = undefined;
          }, this.interval).unref();
        }

        // Remove from queue, we are executing it.
        this.pending.shift();
        // Check if this request is able to be made globally
        await this.rest.invalidBucket.waitUntilRequestAvailable();

        await this.rest.sendRequest(request).catch((e) => {
          this.rest.logger.debug(`Queue ${this.queueType} ${this.url} encountered an error when sending a request.`, e);
          // A throw skipped the bookkeeping `sendRequest` does once it has a response, so both slots this attempt spent have to be handed back
          // here. The rate limit slot is otherwise only restored by the rate limit headers of a response this queue will now never send, which
          // leaves it unable to send anything again, and the invalid request bucket keeps one of its own for the life of the process.
          this.remaining++;
          this.rest.invalidBucket.handleCompletedRequest(999, false);
          request.reject({ ok: false, status: 999, error: 'The queue encontered an unexpected error sending a request.', errorObject: e });
        });
      }
    }

    this.rest.logger.debug(`Queue ${this.queueType} ${this.url} process pending while loop exited with ${this.pending.length}.`);

    // Mark as false so next pending request can be triggered by new loop.
    this.processingPending = false;
    this.cleanup();
  }

  handleCompletedRequest(headers: { max?: number; interval?: number; remaining?: number }): void {
    if (headers.max === 0) {
      this.remaining++;
      return;
    }

    if (!this.frozenAt) this.frozenAt = Date.now();
    if (headers.interval !== undefined) this.interval = headers.interval;
    if (headers.remaining !== undefined) this.remaining = headers.remaining;

    if (this.remaining <= 1) {
      this.timeoutId ??= setTimeout(() => {
        this.remaining = this.max;
        this.timeoutId = undefined;
      }, headers.interval).unref();
    }
  }

  /**
   * Gives back the slot an attempt spent when that attempt ended without a response.
   *
   * `remaining` is otherwise only restored by the rate limit headers of a response, and by the timer `processPending` arms when it runs out of
   * slots, which needs an `interval` that only such a response can teach it. A queue that has not had one yet has neither, so a slot spent on an
   * attempt that fails without a response would stay spent: nothing is ever sent again, so no response can arrive to restore it, and
   * `isQueueClearable` keeps saying no, so the queue is never deleted either. Everything routed through it after that waits forever.
   */
  handleFailedRequest(): void {
    this.remaining++;
  }

  /** Checks if a request is available and adds it to the queue. Also triggers queue processing if not already processing. */
  async makeRequest(options: SendRequestOptions): Promise<void> {
    const signal = options.requestBodyOptions?.signal;

    await this.waitUntilRequestAvailable(signal);

    // The caller gave up while this was waiting for a slot, it has already been rejected and there is nothing left to send.
    if (signal?.aborted) {
      this.cleanup();
      return;
    }

    // `updateTokenQueues` may have re-keyed this queue while the request was waiting, which leaves this instance detached from the manager and
    // unable to ever be given a rate limit slot back, so the request goes to whichever queue holds the key now.
    const owner = this.rest.queues.get(`${this.identifier}${this.url}`) ?? this;

    owner.pending.push(options);
    owner.processPending();
  }

  /** Cleans up the queue by checking if there is nothing left and removing it. */
  cleanup(): void {
    if (!this.isQueueClearable()) {
      this.processPending();
      return;
    }

    this.rest.logger.debug(`[Queue] ${this.queueType} ${this.url}. Delaying delete for ${this.deleteQueueDelay}ms`);

    // Delete in a minute giving a bit of time to allow new requests that may reuse this queue
    clearTimeout(this.deleteQueueTimeout);
    this.deleteQueueTimeout = setTimeout(() => {
      if (!this.isQueueClearable()) {
        this.rest.logger.debug(`[Queue] ${this.queueType} ${this.url}. is not clearable. Restarting processing of queue.`);
        this.processPending();
        return;
      }

      this.rest.logger.debug(`[Queue] ${this.queueType} ${this.url}. Deleting`);

      if (this.timeoutId) clearTimeout(this.timeoutId);

      // `updateTokenQueues` can point this queue's key at another queue that is very much alive, so only the queue the manager actually holds
      // under that key may delete it.
      const key = `${this.identifier}${this.url}`;
      if (this.rest.queues.get(key) === this) this.rest.queues.delete(key);
      this.rest.logger.debug(
        `[Queue] ${this.queueType} ${this.url}. Deleted! Remaining: (${this.rest.queues.size})`,
        [...this.rest.queues.values()].map((queue) => `${queue.queueType}${queue.url}`),
      );
    }, this.deleteQueueDelay).unref();
  }

  /** Simply checks if the queue is able to be cleared or it has requests pending. */
  isQueueClearable(): boolean {
    if (this.firstRequest) return false;
    if (this.waiting.length > 0) return false;
    if (this.pending.length > 0) return false;
    if (this.processing) return false;
    if (this.processingPending) return false;

    return true;
  }

  get queueType(): string {
    return this.identifier.slice(0, this.identifier.indexOf(' '));
  }
}

export interface QueueOptions {
  /**
   * How many requests are remaining.
   *
   * @default 1
   */
  remaining?: number;
  /**
   * Max number of requests allowed in this queue.
   *
   * @default 1
   */
  max?: number;
  /**
   * The time in milliseconds that discord allows to make the max number of requests.
   *
   * @default 0
   */
  interval?: number;
  /** timer to reset to 0 */
  timeoutId?: NodeJS.Timeout;
  /** The url this queue will be handling. */
  url: string;
  /**
   * The time in milliseconds to wait before deleting this queue if it is empty.
   *
   * @default 60000 (one minute)
   */
  deleteQueueDelay?: number;
  /** The base key that identifies this queue in the rest manager */
  identifier: string;
}
