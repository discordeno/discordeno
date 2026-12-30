/** Types for: https://docs.discord.com/developers/resources/webhook */

import type { DiscordEmbed } from '../discord/message.js';
import type { BigString, Camelize } from '../shared.js';
import type { MessageComponents } from './components.js';
import type { AllowedMentions, AttachmentRequest } from './message.js';
import type { CreatePoll } from './poll.js';
import type { FileContent } from './reference.js';

/** https://docs.discord.com/developers/resources/webhook#create-webhook-json-params */
export interface CreateWebhook {
  /**
   * Name of the webhook
   *
   * @remarks
   * Between 1-80 characters.
   */
  name: string;
  /**
   * Image data for the default webhook avatar
   *
   * This needs to be a Data URI scheme.
   */
  avatar?: string | null;
}

/** https://docs.discord.com/developers/resources/webhook#modify-webhook-json-params */
export interface ModifyWebhook {
  /** The default name of the webhook */
  name?: string;
  /** Image for the default webhook avatar */
  avatar?: BigString | null;
  /** The new channel id this webhook should be moved to */
  channelId?: BigString;
}

/** https://docs.discord.com/developers/resources/webhook#execute-webhook-json/form-params */
export interface ExecuteWebhook {
  // Query Parameters

  /**
   * Waits for server confirmation of message send before response, and returns the created message body
   *
   * @remarks
   * When `false` a message that is not saved does not return an error.
   *
   * Treated as `true` when the request includes file attachments or uses an interaction token.
   *
   * @default false
   */
  wait?: boolean;
  /** Send a message to the specified thread within a webhook's channel. The thread will automatically be unarchived. */
  threadId?: BigString;
  /**
   * Whether to respect the `components` field of the request.
   * When enabled, allows application-owned webhooks to use all components and non-owned webhooks to use non-interactive components.
   *
   * @default false
   */
  withComponents?: boolean;

  // JSON Parameters

  /**
   * The message contents
   *
   * @remarks
   * Maximum 2000 characters.
   */
  content?: string;
  /** Override the default username of the webhook */
  username?: string;
  /** Override the default avatar of the webhook */
  avatarUrl?: string;
  /** True if this is a TTS message */
  tts?: boolean;
  /** Embedded `rich` content */
  embeds?: Camelize<DiscordEmbed>[];
  /** Allowed mentions for the message */
  allowedMentions?: AllowedMentions;
  /**
   * The components to include with the message
   *
   * @remarks
   * Application-owned webhooks can always send components.
   * Non-application-owned webhooks cannot send interactive components, and the `components` field will be ignored unless they set the `with_components` query param.
   */
  components?: MessageComponents;
  /** The contents of the files being sent */
  files?: FileContent[];
  /** Metadata for the attachments */
  attachments?: Partial<AttachmentRequest>[];
  /**
   * Message flags combined in a bitfield
   *
   * @see {@link MessageFlags}
   */
  flags?: number;
  /** Name of the thread to create (target channel has to be type of forum channel) */
  threadName?: string;
  /** Array of tag ids to apply to the thread (requires the webhook channel to be a forum or media channel) */
  appliedTags?: BigString[];
  /** A poll object */
  poll?: CreatePoll;
}

/** https://docs.discord.com/developers/resources/webhook#get-webhook-message-query-string-params */
export interface GetWebhookMessageOptions {
  /** id of the thread the message is in */
  threadId: BigString;
}

/** https://docs.discord.com/developers/resources/webhook#edit-webhook-message-json/form-params */
export interface EditWebhookMessageOptions {
  // Query parameters
  /** Id of the thread the message is in */
  threadId?: BigString;
  /**
   * Whether to respect the `components` field of the request.
   * When enabled, allows application-owned webhooks to use all components and non-owned webhooks to use non-interactive components.
   *
   * @default false
   */
  withComponents?: boolean;

  // JSON parameters

  /**
   * The message contents
   *
   * @remarks
   * Maximum 2000 characters.
   */
  content?: string;
  /** Embedded `rich` content */
  embeds?: Camelize<DiscordEmbed>[];
  /**
   * Message flags combined in a bitfield
   *
   * @see {@link MessageFlags}
   */
  flags?: number;
  /** Allowed mentions for the message */
  allowedMentions?: AllowedMentions;
  /**
   * The components to include with the message
   *
   * @remarks
   * Application-owned webhooks can always send components.
   * Non-application-owned webhooks cannot send interactive components, and the `components` field will be ignored unless they set the `with_components` query param.
   */
  components?: MessageComponents;
  /** The contents of the files being sent */
  files?: FileContent[];
  /** Attached files to keep and their metadata */
  attachments?: Partial<AttachmentRequest>[];
  /**
   * A poll!
   *
   * @remarks
   * Polls can only be added when editing a deferred interaction response.
   */
  poll?: CreatePoll;
}

/** https://docs.discord.com/developers/resources/webhook#delete-webhook-message-query-string-params */
export interface DeleteWebhookMessageOptions {
  /** id of the thread the message is in */
  threadId: BigString;
}
