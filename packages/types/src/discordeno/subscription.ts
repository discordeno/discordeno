/** Types for: https://docs.discord.com/developers/resources/subscription */

import type { BigString } from '../shared.js';

/** https://docs.discord.com/developers/resources/subscription#query-string-params */
export interface ListSkuSubscriptionsOptions {
  /** List subscriptions before this ID */
  before?: BigString;
  /** List subscriptions after this ID */
  after?: BigString;
  /**
   * Number of results to return
   *
   * @remarks
   * Between 1-100.
   *
   * @default 50
   */
  limit?: number;
  /** User ID for which to return subscriptions. Required except for OAuth queries. */
  userId?: BigString;
}
