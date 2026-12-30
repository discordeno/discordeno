/** Types for: https://docs.discord.com/developers/resources/channel */

import type { ChannelFlags, ChannelTypes, ForumLayout, OverwriteTypes, SortOrderTypes, VideoQualityModes } from '../discord/channel.js';
import type { TargetTypes } from '../discord/invite.js';
import type { DiscordEmbed, MessageFlags } from '../discord/message.js';
import type { BigString, Camelize } from '../shared.js';
import type { MessageComponents } from './components.js';
import type { AllowedMentions, AttachmentRequest } from './message.js';
import type { FileContent } from './reference.js';

/** https://docs.discord.com/developers/resources/channel#overwrite-object-overwrite-structure */
export interface Overwrite {
  /** Role or user id */
  id: BigString;
  /** Either 0 (role) or 1 (member) */
  type: OverwriteTypes;

  // NOTE:
  // - Discord says that these are always present, we keep them as optional (and allow for null) because when it is sent it can be null / not present, https://docs.discord.com/developers/resources/guild#create-guild-channel-json-params, specificly the **
  /** Permission bit set */
  allow?: BigString | null;
  /** Permission bit set */
  deny?: BigString | null;
}

// This needs the prefix Discordeno to avoid conflicts with the @discordeno/bot types.
/** https://docs.discord.com/developers/resources/channel#default-reaction-object-default-reaction-structure */
export interface DiscordenoDefaultReactionEmoji {
  /** The id of a guild's custom emoji */
  emoji_id: BigString | null;
  /** The unicode character of the emoji */
  emoji_name: string | null;
}

// This needs the prefix Discordeno to avoid conflicts with the @discordeno/bot types.
/** https://docs.discord.com/developers/resources/channel#forum-tag-object-forum-tag-structure */
export interface DiscordenoForumTag {
  /** The id of the tag */
  id: string;
  /**
   * The name of the tag
   *
   * @remarks
   * Between 0-20 characters.
   */
  name: string;
  /** Whether this tag can only be added to or removed from threads by a member with the MANAGE_THREADS permission */
  moderated: boolean;
  /**
   * The id of a guild's custom emoji
   *
   * @remarks
   * At most one of `emoji_id` and `emoji_name` may be set.
   */
  emoji_id: BigString | null;
  /**
   * The unicode character of the emoji
   *
   * @remarks
   * At most one of `emoji_id` and `emoji_name` may be set.
   */
  emoji_name: string | null;
}

// Since this is a merge of 3 types, the properties appear in order of their first appearance in the 3 types
/**
 * - https://docs.discord.com/developers/resources/channel#modify-channel-json-params-group-dm
 * - https://docs.discord.com/developers/resources/channel#modify-channel-json-params-guild-channel
 * - https://docs.discord.com/developers/resources/channel#modify-channel-json-params-thread
 */
export interface ModifyChannel {
  // Group DM
  /**
   * Channel name
   *
   * @remarks
   * Between 1-100 characters.
   *
   * This is valid only when editing group dms, any guild channel type, or a thread.
   */
  name?: string;
  /**
   * Base64 encoded icon
   *
   * @remarks
   * This is valid only when editing group dms.
   */
  icon?: string;

  // Guild Channel
  /**
   * The type of channel
   *
   * @remarks
   * You can only convert between {@link ChannelTypes.GuildText} channels and {@link ChannelTypes.GuildAnnouncement} channels when the guild has the `NEWS` feature.
   *
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText} or {@link ChannelTypes.GuildAnnouncement}.
   */
  type?: ChannelTypes;
  /**
   * The position of the channel in the left-hand listing (channels with the same position are sorted by id)
   *
   * @remarks
   * This is only valid when editing a guild channel of any type.
   */
  position?: number | null;
  /**
   * Channel topic
   *
   * @remarks
   * Between 0-1024 characters, or 0-4096 characters for {@link ChannelTypes.GuildForum} and {@link ChannelTypes.GuildMedia} channels.
   *
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText}, {@link ChannelTypes.GuildAnnouncement}, {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  topic?: string | null;
  /**
   * Whether the channel is age-restricted
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText}, {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildAnnouncement}, {@link ChannelTypes.GuildStageVoice} {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  nsfw?: boolean | null;
  /**
   * Amount of seconds a user has to wait before sending another message in seconds
   *
   * @remarks
   * Between 0-21600.
   *
   * Bots and users with the permission `BYPASS_SLOWMODE`, are unaffected.
   *
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText}, {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildStageVoice} {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}, or a thread.
   */
  rateLimitPerUser?: number | null;
  /**
   * The bitrate (in bits per second) of the voice or stage channel
   *
   * @remarks
   * Minimum 8000 bits.
   *
   * For voice channels:
   * - normal servers can set bitrate up to 96000
   * - servers with Boost level 1 can set up to 128000
   * - servers with Boost level 2 can set up to 256000
   * - servers with Boost level 3 or the `VIP_REGIONS` guild feature can set up to 384000.
   *
   * For stage channels, bitrate can be set up to 64000.
   *
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildStageVoice}.
   */
  bitrate?: number | null;
  /**
   * The user limit of the voice or stage channel (0 refers to no limit)
   *
   * @remarks
   * - For voice channels, the max is set to 99
   * - For stage channels, the max is set to 10,000
   *
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildStageVoice}.
   */
  userLimit?: number | null;
  /**
   * Channel or category-specific permissions
   *
   * @remarks
   * This is valid when editing a guild channel of any type.
   */
  permissionOverwrites?: Overwrite[] | null;
  /**
   * Id of the new parent category for a channel
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText}, {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildAnnouncement}, {@link ChannelTypes.GuildStageVoice} {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  parentId?: BigString | null;
  /**
   * Voice region id for the voice channel, automatic when set to null
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildStageVoice}.
   */
  rtcRegion?: string | null;
  /**
   * The camera video quality mode of the voice channel
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildStageVoice}.
   */
  videoQualityMode?: VideoQualityModes | null;
  /**
   * The default duration that the clients use (not the API) for newly created threads in the channel, in minutes, to automatically archive the thread after recent activity
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText}, {@link ChannelTypes.GuildAnnouncement}, {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  defaultAutoArchiveDuration?: 60 | 1440 | 4320 | 10080 | null;
  /**
   * Channel flags combined as a bitfield.
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText}, {@link ChannelTypes.GuildVoice}, {@link ChannelTypes.GuildAnnouncement}, {@link ChannelTypes.GuildMedia}, {@link ChannelTypes.GuildForum} or a thread.
   *
   * @see {@link ChannelFlags}
   */
  flags?: number;
  /**
   * The set of tags that can be used in a {@link ChannelTypes.GuildForum} or a {@link ChannelTypes.GuildMedia} channel
   *
   * @remarks
   * Maximum 20 tags.
   *
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  availableTags?: DiscordenoForumTag[];
  /**
   * The emoji to show in the add reaction button on a thread in a {@link ChannelTypes.GuildForum} or a {@link ChannelTypes.GuildMedia} channel
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  defaultReactionEmoji?: DiscordenoDefaultReactionEmoji | null;
  /**
   * The initial `rate_limit_per_user` to set on newly created threads in a channel.
   *
   * @remarks
   * This field is copied to the thread at creation time and does not live update.
   *
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildText}, {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  defaultThreadRateLimitPerUser?: number;
  /**
   * The default sort order type used to order posts in {@link ChannelTypes.GuildForum} and {@link ChannelTypes.GuildMedia} channels
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildForum} or {@link ChannelTypes.GuildMedia}.
   */
  defaultSortOrder?: SortOrderTypes | null;
  /**
   * The default forum layout type used to display posts in {@link ChannelTypes.GuildForum} channels
   *
   * @remarks
   * This is only valid when editing a guild channel of type {@link ChannelTypes.GuildForum}.
   */
  defaultForumLayout?: ForumLayout;

  // Thread
  /**
   * Whether the thread is archived
   *
   * @remarks
   * This is only valid when editing a thread.
   */
  archived?: boolean;
  /**
   * The thread will stop showing in the channel list after `auto_archive_duration` minutes of inactivity
   *
   * @remarks
   * This is only valid when editing a thread.
   */
  autoArchiveDuration?: 60 | 1440 | 4320 | 10080;
  /**
   * Whether the thread is locked. When a thread is locked, only users with `MANAGE_THREADS` can unarchive it
   *
   * @remarks
   * This is only valid when editing a thread.
   */
  locked?: boolean;
  /**
   * Whether non-moderators can add other non-moderators to a thread
   *
   * @remarks
   * Only available on private threads.
   *
   * This is only valid when editing a thread.
   */
  invitable?: boolean;
  /**
   * The IDs of the set of tags that have been applied to a thread in a {@link ChannelTypes.GuildForum} or a {@link ChannelTypes.GuildMedia} channel
   *
   * @remarks
   * Maximum 5 tags.
   *
   * This is only valid when editing a thread.
   */
  appliedTags?: BigString[];
}

/** https://docs.discord.com/developers/resources/channel#set-voice-channel-status */
export interface SetVoiceChannelStatus {
  /**
   * New voice channel status
   *
   * @remarks
   * Maximum 500 characters.
   */
  status: string | null;
}

/** https://docs.discord.com/developers/resources/channel#edit-channel-permissions-json-params */
export interface EditChannelPermissionOverridesOptions {
  // This is included in here however it is a route parameter
  /** Role or user id */
  id: BigString;

  /** Either 0 (role) or 1 (member) */
  type: OverwriteTypes;

  /** The bitwise value of all allowed permissions */
  allow?: string | null;
  /** The bitwise value of all disallowed permissions */
  deny?: string | null;
}

/** https://docs.discord.com/developers/resources/channel#create-channel-invite-jsonform-params */
export interface CreateChannelInvite {
  /**
   * Duration of invite in seconds before expiry, or 0 for never.
   *
   * @remarks
   * Between 0-604800 (7 days).
   *
   * @default 86400 (24 hours)
   */
  maxAge?: number;
  /**
   * Max number of users or 0 for unlimited.
   *
   * @remarks
   * Between 0-100.
   *
   * @default 0
   */
  maxUses?: number;
  /**
   * Whether this invite only grants temporary membership.
   *
   * @default false
   */
  temporary?: boolean;
  /**
   * If true, don't try to reuse similar invite (useful for creating many unique one time use invites).
   *
   * @default false
   */
  unique?: boolean;
  /** The type of target for this voice channel invite */
  targetType?: TargetTypes;
  /** The id of the user whose stream to display for this invite, required if `target_type` is 1, the user must be streaming in the channel */
  targetUserId?: BigString;
  /** The id of the embedded application to open for this invite, required if `target_type` is 2, the application must have the `EMBEDDED` flag */
  targetApplicationId?: BigString;
  /**
   * A csv file with a single column of user IDs for all the users able to accept this invite
   *
   * @remarks
   * Uploading a file with invalid user IDs will result in a 400 with the invalid IDs described.
   */
  targetUsersFile?: Blob;
  /**
   * An array of IDs of all users able to see and accept this invite.
   *
   * @remarks
   * Maximum 1000 IDs.
   *
   * `targetUserIds` and `targetUsersFile` are mutually exclusive, only one can be sent at a time.
   */
  targetUserIds?: BigString[];
  /**
   * The role ID(s) for roles in the guild given to the users that accept this invite
   *
   * @remarks
   * Requires the `MANAGE_ROLES` permission and cannot assign roles with higher permissions than the sender.
   */
  roleIds?: BigString[];
}

/** https://docs.discord.com/developers/resources/channel#group-dm-add-recipient-json-params */
export interface AddDmRecipientOptions {
  /** access token of a user that has granted your app the `gdm.join` scope */
  accessToken: string;
  /** nickname of the user being added */
  nick: string;
}

/** https://docs.discord.com/developers/resources/channel#start-thread-from-message-json-params */
export interface StartThreadWithMessage {
  /**
   * Thread name
   *
   * @remarks
   * Between 1-100 characters.
   */
  name: string;
  /** Duration in minutes to automatically archive the thread after recent activity */
  autoArchiveDuration?: 60 | 1440 | 4320 | 10080;
  /**
   * Amount of seconds a user has to wait before sending another message
   *
   * @remarks
   * Between 0-21600.
   */
  rateLimitPerUser?: number | null;
}

/** https://docs.discord.com/developers/resources/channel#start-thread-without-message-json-params */
export interface StartThreadWithoutMessage {
  /**
   * Thread name
   *
   * @remarks
   * Between 1-100 characters.
   */
  name: string;
  /** Duration in minutes to automatically archive the thread after recent activity */
  autoArchiveDuration?: 60 | 1440 | 4320 | 10080;
  /**
   * The type of thread to create.
   *
   * @default ChannelTypes.PrivateThread
   */
  type?: ChannelTypes.AnnouncementThread | ChannelTypes.PublicThread | ChannelTypes.PrivateThread;
  /** Whether non-moderators can add other non-moderators to a thread; only available when creating a private thread */
  invitable?: boolean;
  /**
   * Amount of seconds a user has to wait before sending another message
   *
   * @remarks
   * Between 0-21600.
   */
  rateLimitPerUser?: number | null;
}

/** https://docs.discord.com/developers/resources/channel#start-thread-in-forum-or-media-channel-jsonform-params*/
export interface CreateForumPostWithMessage {
  /**
   * Thread name
   *
   * @remarks
   * Between 1-100 characters.
   */
  name: string;
  /** Duration in minutes to automatically archive the thread after recent activity */
  autoArchiveDuration?: 60 | 1440 | 4320 | 10080;
  /**
   * Amount of seconds a user has to wait before sending another message
   *
   * @remarks
   * Between 0-21600.
   */
  rateLimitPerUser?: number | null;
  /** contents of the first message in the forum/media thread */
  message: ForumAndMediaThreadMessage;
  /** The IDs of the set of tags that have been applied to a thread in a GUILD_FORUM or a GUILD_MEDIA channel */
  appliedTags?: BigString[];
  /** The contents of the files being sent */
  files?: FileContent[];
}

/** https://docs.discord.com/developers/resources/channel#start-thread-in-forum-or-media-channel-forum-and-media-thread-message-params-object */
export interface ForumAndMediaThreadMessage {
  /**
   * The message contents
   *
   * @remarks
   * Maximum 2000 characters.
   */
  content?: string;
  /**
   * Embedded `rich` content
   *
   * @remarks
   * Maximum 6000 characters.
   */
  embeds?: Camelize<DiscordEmbed>[];
  /** Allowed mentions for the message */
  allowedMentions?: AllowedMentions;
  /** The components you would like to have sent in this message */
  components?: MessageComponents;
  /**
   * IDs of stickers in the server to send in the message
   *
   * @remarks
   * Maximum 3.
   */
  stickerIds?: BigString[];
  /** Metadata for the attachments */
  attachments?: Partial<AttachmentRequest>[];
  /**
   * Message flags combined as a bitfield, only SUPPRESS_EMBEDS, SUPPRESS_NOTIFICATIONS and IS_COMPONENTS_V2 can be set
   *
   * @see {@link MessageFlags}
   */
  flags?: number;
}

/** https://docs.discord.com/developers/resources/channel#get-thread-member-query-string-params */
export interface GetThreadMember {
  /** Whether to include a guild member object for the thread member */
  withMember?: boolean;
}

/** https://docs.discord.com/developers/resources/channel#list-thread-members-query-string-params */
export interface ListThreadMembers {
  /** Whether to include a guild member object for the thread member */
  withMember?: boolean;
  /** Get thread members after this user ID */
  after?: BigString;
  /**
   * Max number of thread members to return
   *
   * @remarks
   * Between 1-100.
   *
   * @default 100
   */
  limit?: BigString;
}

/**
 * - https://docs.discord.com/developers/resources/channel#list-public-archived-threads-query-string-params
 * - https://docs.discord.com/developers/resources/channel#list-private-archived-threads-query-string-params
 * - https://docs.discord.com/developers/resources/channel#list-joined-private-archived-threads-query-string-params
 */
export interface ListArchivedThreads {
  /** Returns threads before this timestamp */
  before?: number;
  /** Optional maximum number of threads to return */
  limit?: number;
}

/** https://docs.discord.com/developers/resources/channel#get-channel-member-permissions-query-string-params */
export interface GetChannelMemberPermissions {
  /**
   * Whether to apply implicit permission masking for missing `VIEW_CHANNEL` or voice/stage `CONNECT`. Not applied when the target member is a bot
   *
   * @default true
   */
  implicit?: boolean;
}

/** https://docs.discord.com/developers/resources/channel#get-channel-role-permissions-query-string-params */
export interface GetChannelRolePermissions {
  /**
   * Whether to apply implicit permission masking for missing `VIEW_CHANNEL` or voice/stage `CONNECT`
   *
   * @default true
   */
  implicit?: boolean;
}
