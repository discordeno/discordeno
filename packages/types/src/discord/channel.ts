/** Types for: https://docs.discord.com/developers/resources/channel */

import type { DiscordThreadCreateExtra } from './gateway.js';
import type { DiscordMember } from './guild.js';
import type { DiscordUser } from './user.js';

/** https://docs.discord.com/developers/resources/channel#channel-object-channel-structure */
export interface DiscordChannel extends Partial<DiscordThreadCreateExtra> {
  /** The id of the channel */
  id: string;
  /** The type of channel */
  type: ChannelTypes;
  /**
   * The id of the guild
   *
   * @remarks
   * May be missing for some channel object received over gateway guild dispatches.
   */
  guild_id?: string;
  /**
   * Sorting position of the channel
   *
   * @remarks
   * Channels with the same position are sorted by id.
   */
  position?: number;
  /** Explicit permission overwrites for members and roles */
  permission_overwrites?: DiscordOverwrite[];
  /**
   * The name of the channel
   *
   * @remarks
   * Between 1-100 characters.
   */
  name?: string;
  /**
   * The channel topic
   *
   * @remarks
   * Between 0-4096 characters for `GUILD_FORUM` and `GUILD_MEDIA` channels, 0-1024 characters for all others.
   */
  topic?: string | null;
  /** Whether the channel is age-restricted */
  nsfw?: boolean;
  /** The id of the last message sent in this channel (may not point to an existing or valid message or thread) */
  last_message_id?: string | null;
  /** The bitrate (in bits per second) of the voice or stage channel */
  bitrate?: number;
  /** The user limit of the voice or stage channel */
  user_limit?: number;
  /**
   * Amount of seconds a user has to wait before sending another message
   *
   * @remarks
   * Between 0-21600.
   *
   * Bots, as well as users with the permission `BYPASS_SLOWMODE`, are unaffected.
   *
   * `rate_limit_per_user` also applies to thread creation. Users can send one message and create one thread during each `rate_limit_per_user` interval.
   */
  rate_limit_per_user?: number;
  /** the recipients of the DM */
  recipients?: DiscordUser[];
  /** icon hash of the group DM */
  icon?: string;
  /** Id of the creator of the group DM or the thread */
  owner_id?: string;
  /** Application id of the group DM creator if it is bot-created */
  application_id?: string | null;
  /** For group DM channels: whether the channel is managed by an application via the `gdm.join` OAuth2 scope. */
  managed?: boolean;
  /**
   * Id of the parent channel.
   *
   * @remarks
   * For a guild channel this will reference a category ID, each category can contain up to 50 channels.
   *
   * For threads this will reference the text channel the thread was created in.
   */
  parent_id?: string | null;
  /**
   * When the last pinned message was pinned.
   *
   * @remarks
   * This may be null in events such as GUILD_CREATE when a message is not pinned.
   */
  last_pin_timestamp?: string | null;
  /** Voice region id for the voice or stage channel, automatic when set to null */
  rtc_region?: string | null;
  /** The camera video quality mode of the voice channel, 1 when not present */
  video_quality_mode?: VideoQualityModes;
  /**

   * An approximate count of messages in a thread, does not include deleted messages or the initial message
   * 
   * @remarks
   * For threads created before July 1, 2022, the message count is inaccurate when it's greater than 50.
   */
  message_count?: number;
  /** An approximate count of users in a thread, stops counting at 50 */
  member_count?: number;
  /** Thread-specific fields not needed by other channels */
  thread_metadata?: DiscordThreadMetadata;
  /** Thread member object for the current user, if they have joined the thread, only included on certain API endpoints */
  member?: DiscordThreadMember;
  /**
   * Default duration for newly created threads, in minutes, to automatically archive the thread after recent activity.
   *
   * @remarks
   * Can be set to: 60, 1440, 4320, 10080.
   */
  default_auto_archive_duration?: number;
  /**
   * Computed permissions for the invoking user in the channel.
   *
   * @remarks
   * This does not include implicit permissions, which may need to be checked separately.
   *
   * Only presented when part of `resolved` data received on an interaction.
   */
  permissions?: string;
  /**
   * computed permissions for the bot user in the channel, including overwrites.
   *
   * @remarks
   * This does not include implicit permissions, which may need to be checked separately.
   *
   * Only included when part of the `resolved` data received on an interaction.
   */
  app_permissions?: string;
  /** The flags of the channel */
  flags?: ChannelFlags;
  /** number of messages ever sent in a thread, it's similar to `message_count` on message creation, but will not decrement the number when a message is deleted */
  total_message_sent?: number;
  /** The set of tags that can be used in a GUILD_FORUM or GUILD_MEDIA channel */
  available_tags?: DiscordForumTag[];
  /** The IDs of the set of tags that have been applied to a thread in a GUILD_FORUM or GUILD_MEDIA channel */
  applied_tags?: string[];
  /** the emoji to show in the add reaction button on a thread in a GUILD_FORUM or GUILD_MEDIA channel */
  default_reaction_emoji?: DiscordDefaultReactionEmoji | null;
  /**
   * The initial `rate_limit_per_user` to set on newly created threads in a channel.
   *
   * @remarks
   * This field is copied to the thread at creation time and does not live update.
   */
  default_thread_rate_limit_per_user?: number;
  /**
   * The default sort order type used to order posts in `GUILD_FORUM` and `GUILD_MEDIA` channels.
   *
   * @remarks
   * A `null` value indicates a preferred sort order hasn't been set by a channel admin.
   *
   * @default null
   */
  default_sort_order?: SortOrderTypes | null;
  /**
   * The default forum layout view used to display posts in `GUILD_FORUM` channels.
   *
   * @remarks
   * A value of `0` indicates a layout view has not been set by a channel admin.
   *
   * @default 0
   */
  default_forum_layout?: ForumLayout;
}

/** https://docs.discord.com/developers/resources/channel#channel-object-channel-types */
export enum ChannelTypes {
  /** A text channel within a server */
  GuildText,
  /** A direct message between users */
  DM,
  /** A voice channel within a server */
  GuildVoice,
  /** A direct message between multiple users */
  GroupDm,
  /**
   * An organizational category that contains channels
   *
   * @remarks
   * Maximum 50 channels.
   */
  GuildCategory,
  /** A channel that users can follow and crosspost into their own server */
  GuildAnnouncement,
  /** A temporary sub-channel within a GUILD_ANNOUNCEMENT channel */
  AnnouncementThread = 10,
  /** A temporary sub-channel within a GUILD_TEXT or GUILD_FORUM channel */
  PublicThread,
  /** A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission */
  PrivateThread,
  /** A voice channel for hosting events with an audience */
  GuildStageVoice,
  /** A channel in a hub containing the listed servers */
  GuildDirectory,
  /** A channel which can only contains threads */
  GuildForum,
  /** Channel that can only contain threads, similar to GUILD_FORUM channels */
  GuildMedia,
}

/** https://docs.discord.com/developers/resources/channel#channel-object-video-quality-modes */
export enum VideoQualityModes {
  /** Discord chooses the quality for optimal performance */
  Auto = 1,
  /** 720p */
  Full,
}

/** https://docs.discord.com/developers/resources/channel#channel-object-channel-flags */
export enum ChannelFlags {
  None,
  /** this thread is pinned to the top of its parent `GUILD_FORUM` channel */
  Pinned = 1 << 1,
  /** Whether a tag is required to be specified when creating a thread in a `GUILD_FORUM` or a GUILD_MEDIA channel. Tags are specified in the `applied_tags` field. */
  RequireTag = 1 << 4,
  /** When set hides the embedded media download options. Available only for media channels. */
  HideMediaDownloadOptions = 1 << 15,
  /**
   * This channel's metadata has been obfuscated because the current user cannot view it.
   *
   * @remarks
   * Only ever set on channels received over the Gateway; the HTTP API never sets this flag.
   */
  ChannelObfuscated = 1 << 17,
  /**
   * This channel is a Spoiler Channel i.e. users must opt in to view its contents.
   *
   * @remarks
   * Can be set on all textual guild channels and voice channels (not `GUILD_STAGE`).
   * Can only be set if channel's `nsfw` is false.
   */
  IsSpoilerChannel = 1 << 21,
}

/** https://docs.discord.com/developers/resources/channel#channel-object-sort-order-types */
export enum SortOrderTypes {
  /** Sort forum posts by activity */
  LatestActivity,
  /** Sort forum posts by creation time (from most recent to oldest) */
  CreationDate,
}

/** https://docs.discord.com/developers/resources/channel#channel-object-forum-layout-types */
export enum ForumLayout {
  /** No default has been set for forum channel. */
  NotSet = 0,
  /** Display posts as a list. */
  ListView = 1,
  /** Display posts as a collection of tiles. */
  GalleryView = 2,
}

/** https://docs.discord.com/developers/resources/channel#followed-channel-object-followed-channel-structure */
export interface DiscordFollowedChannel {
  /** Source message id */
  channel_id: string;
  /** Created target webhook id */
  webhook_id: string;
}

/** https://docs.discord.com/developers/resources/channel#overwrite-object-overwrite-structure */
export enum OverwriteTypes {
  Role,
  Member,
}

/** https://docs.discord.com/developers/resources/channel#overwrite-object-overwrite-structure */
export interface DiscordOverwrite {
  /** Either 0 (role) or 1 (member) */
  type: OverwriteTypes;
  /** Role or user id */
  id: string;
  /** Permission bit set */
  allow?: string;
  /** Permission bit set */
  deny?: string;
}

/** https://docs.discord.com/developers/resources/channel#thread-metadata-object-thread-metadata-structure */
export interface DiscordThreadMetadata {
  /** Whether the thread is archived */
  archived: boolean;
  /** Duration in minutes to automatically archive the thread after recent activity */
  auto_archive_duration: 60 | 1440 | 4320 | 10080;
  /** Timestamp when the thread's archive status was last changed, used for calculating recent activity */
  archive_timestamp: string;
  /** When a thread is locked, only users with `MANAGE_THREADS` can unarchive it */
  locked: boolean;
  /** whether non-moderators can add other non-moderators to a thread; only available on private threads */
  invitable?: boolean;
  /** Timestamp when the thread was created; only populated for threads created after 2022-01-09 */
  create_timestamp?: string | null;
}

/** https://docs.discord.com/developers/resources/channel#thread-member-object-thread-member-structure */
export interface DiscordThreadMember {
  /**
   * The id of the thread
   *
   * @remarks
   * This value is omitted when sent from a `GUILD_CREATE` event.
   */
  id: string;
  /**
   * The id of the user
   *
   * @remarks
   * This value is omitted when sent from a `GUILD_CREATE` event.
   */
  user_id: string;
  /** The time the current user last joined the thread */
  join_timestamp: string;
  /** Any user-thread settings, currently only used for notifications */
  flags: number;
  /**
   * The member object of the user
   *
   * @remarks
   * This value is omitted when sent from a `GUILD_CREATE` event.
   *
   * Only present when `with_member` is true when calling the List Thread Members and Get Thread Member endpoints.
   */
  member?: DiscordMember;
}

/** https://docs.discord.com/developers/resources/channel#thread-member-object-thread-member-structure, the first asterisk */
export interface DiscordThreadMemberGuildCreate extends Omit<DiscordThreadMember, 'id' | 'user_id' | 'member'> {}

/** https://docs.discord.com/developers/resources/channel#default-reaction-object-default-reaction-structure */
export interface DiscordDefaultReactionEmoji {
  /** The id of a guild's custom emoji */
  emoji_id: string | null;
  /** The unicode character of the emoji */
  emoji_name: string | null;
}

/** https://docs.discord.com/developers/resources/channel#forum-tag-object-forum-tag-structure */
export interface DiscordForumTag {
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
  emoji_id: string | null;
  /**
   * The unicode character of the emoji
   *
   * @remarks
   * At most one of `emoji_id` and `emoji_name` may be set.
   */
  emoji_name: string | null;
}

/**
 * https://docs.discord.com/developers/resources/channel#list-public-archived-threads
 * https://docs.discord.com/developers/resources/channel#list-private-archived-threads
 * https://docs.discord.com/developers/resources/channel#list-joined-private-archived-threads
 */
export interface DiscordListArchivedThreads {
  /** The archived threads */
  threads: DiscordChannel[];
  /** A thread member object for each returned thread the current user */
  members: DiscordThreadMember[];
  /** Whether there are potentially additional threads that could be returned on a subsequent call */
  has_more: boolean;
}
