import type {
  ActivityTypes,
  ApplicationCommandOptionTypes,
  ApplicationCommandPermissionTypes,
  ApplicationCommandTypes,
  ApplicationFlags,
  AttachmentFlags,
  AuditLogEvents,
  AutoModerationActionType,
  AutoModerationEventTypes,
  AutoModerationTriggerTypes,
  BigString,
  ButtonStyles,
  Camelize,
  ChannelTypes,
  CheckboxGroupOption,
  DefaultMessageNotificationLevels,
  DiscordActivityInstanceResource,
  DiscordActivityLocationKind,
  DiscordActivityParty,
  DiscordActivitySecrets,
  DiscordActivityTimestamps,
  DiscordApplicationEventWebhookStatus,
  DiscordApplicationIntegrationType,
  DiscordAuditLogChange,
  DiscordAutoModerationRuleTriggerMetadataPresets,
  DiscordBaseTheme,
  DiscordContentScanMetadata,
  DiscordEmbedFlags,
  DiscordEmbedMediaFlags,
  DiscordEntitlementType,
  DiscordGuildOnboardingMode,
  DiscordGuildOnboardingPromptType,
  DiscordInteractionContextType,
  DiscordInviteType,
  DiscordMessageReferenceType,
  DiscordPollLayoutType,
  DiscordScheduledEventRecurrenceRuleFrequency,
  DiscordScheduledEventRecurrenceRuleMonth,
  DiscordScheduledEventRecurrenceRuleNWeekday,
  DiscordScheduledEventRecurrenceRuleWeekday,
  DiscordSkuType,
  DiscordStatusDisplayType,
  DiscordSubscriptionStatus,
  DiscordTeamMemberRole,
  DiscordTemplateSerializedSourceGuild,
  DiscordUnfurledMediaItemFlags,
  DiscordWebhookEventType,
  EmbedTypes,
  ExplicitContentFilterLevels,
  ForumLayout,
  GuildAgeRestrictionLevel,
  IntegrationExpireBehaviors,
  InteractionCallbackData,
  InteractionCallbackOptions,
  InteractionResponseTypes,
  InteractionTypes,
  Localization,
  MenuActionItemStyles,
  MessageActivityTypes,
  MessageComponentTypes,
  MessageFlags,
  MessageTypes,
  MfaLevels,
  OAuth2Scope,
  OverwriteTypes,
  PremiumTiers,
  PremiumTypes,
  PresenceStatus,
  RadioGroupOption,
  RoleFlags,
  ScheduledEventEntityType,
  ScheduledEventPrivacyLevel,
  ScheduledEventStatus,
  SelectOption,
  SeparatorSpacingSize,
  SkuFlags,
  SortOrderTypes,
  StickerFormatTypes,
  StickerTypes,
  SystemChannelFlags,
  TargetTypes,
  TeamMembershipStates,
  TextStyles,
  ThumbnailSizes,
  VerificationLevels,
  VideoQualityModes,
  WebhookTypes,
} from '@discordeno/types';
import type { Collection, ImageOptions } from '@discordeno/utils';
import type { Bot } from '../bot.js';
import type { InteractionResolvedDataChannelKeys } from '../commandOptionsParser.js';
import type { TransformerInformations } from '../transformers.js';
import type { ChannelToggles } from './toggles/channel.js';
import type { EmojiToggles } from './toggles/emoji.js';
import type { GuildFeatureKeys, GuildToggles } from './toggles/guild.js';
import type { MemberToggles } from './toggles/member.js';
import type { Permissions } from './toggles/Permissions.js';
import type { RoleToggles } from './toggles/role.js';
import type { ToggleBitfield } from './toggles/ToggleBitfield.js';
import type { UserToggles } from './toggles/user.js';
import type { VoiceStateToggles } from './toggles/voice.js';

/**
 * The key that holds the name of the transformer in {@link Transformed}.
 *
 * @remarks
 * This is exported as a type because it does not exist at runtime.
 *
 * @private This is subject to breaking changes without notice.
 */
declare const TransformerSymbol: unique symbol;

export type { TransformerSymbol };

/**
 * The base of all the objects that support desired properties.
 *
 * @private This is subject to breaking changes without notice.
 */
export interface Transformed<TKey extends keyof TransformerInformations> {
  /**
   * The name of the transformer of this object, used to find its desired properties.
   *
   * @remarks
   * This only exists in the types, the objects do not have it.
   */
  [TransformerSymbol]?: TKey;
}

export interface Activity extends Transformed<'activity'> {
  /** The activity's name */
  name: string;
  /** Activity type */
  type: ActivityTypes;
  /** Stream url, is validated when type is 1 */
  url?: string;
  /** Unix timestamp of when the activity was added to the user's session */
  createdAt: number;
  /** Unix timestamps for start and/or end of the game */
  timestamps?: DiscordActivityTimestamps;
  /** Application id for the game */
  applicationId?: bigint;
  /** Controls which field is displayed in the user's status text in the member list */
  statusDisplayType?: DiscordStatusDisplayType;
  /** What the player is currently doing */
  details?: string;
  /** URL that is linked when clicking on the details text */
  detailsUrl?: string;
  /** The user's current party status */
  state?: string;
  /** URL that is linked when clicking on the state text */
  stateUrl?: string;
  /** The emoji used for a custom status */
  emoji?: ActivityEmoji;
  /** Information for the current party of the player */
  party?: DiscordActivityParty;
  /** Images for the presence and their hover texts */
  assets?: ActivityAssets;
  /** Secrets for Rich Presence joining and spectating */
  secrets?: DiscordActivitySecrets;
  /** Whether or not the activity is an instanced game session */
  instance?: boolean;
  /** Activity flags `OR`d together, describes what the payload includes */
  flags?: number;
  /**
   * The custom buttons shown in the Rich Presence
   *
   * @remarks
   * Maximum 2.
   */
  buttons?: ActivityButton[];
}

export interface ActivityEmoji extends Transformed<'activityEmoji'> {
  id?: bigint;
  animated?: boolean;
  name: string;
}

export interface ActivityAssets extends Transformed<'activityAssets'> {
  /** The id for a large asset of the activity, usually a snowflake */
  largeImage?: string;
  /** Text displayed when hovering over the large image of the activity */
  largeText?: string;
  /** URL that is opened when clicking on the large image */
  largeUrl?: string;
  /** The id for a small asset of the activity, usually a snowflake */
  smallImage?: string;
  /** Text displayed when hovering over the small image of the activity */
  smallText?: string;
  /** URL that is opened when clicking on the small image */
  smallUrl?: string;
  /** See Activity Asset Image. Displayed as a banner on a Game Invite. */
  inviteCoverImage?: string;
}

export interface ActivityButton {
  url: string;
  label: string;
}

export interface ActivityInstance extends Transformed<'activityInstance'> {
  /** Application ID */
  applicationId: bigint;
  /** Activity Instance ID */
  instanceId: string;
  /** Unique identifier for the launch */
  launchId: bigint;
  /** The Location the instance is running in */
  location: ActivityLocation;
  /** The IDs of the Users currently connected to the instance */
  users: bigint[];
}

export interface ActivityLocation extends Transformed<'activityLocation'> {
  /** The unique identifier for the location */
  id: string;
  /** Enum describing kind of location */
  kind: DiscordActivityLocationKind;
  /** The id of the Channel */
  channelId: bigint;
  /** The id of the Guild */
  guildId?: bigint;
}

export interface Application extends Transformed<'application'> {
  flags?: ApplicationFlags;
  flagsNew?: ToggleBitfield;
  icon?: bigint;
  rpcOrigins?: string[];
  termsOfServiceUrl?: string;
  privacyPolicyUrl?: string;
  primarySkuId?: string;
  slug?: string;
  coverImage?: bigint;
  owner?: User;
  team?: Team;
  guildId?: bigint;
  guild?: Guild;
  id: bigint;
  name: string;
  description: string;
  botPublic: boolean;
  botRequireCodeGrant: boolean;
  verifyKey: string;
  customInstallUrl?: string;
  approximateGuildCount?: number;
  approximateUserInstallCount?: number;
  approximateUserAuthorizationCount?: number;
  installParams?: ApplicationInstallParams;
  bot?: User;
  redirectUris?: string[];
  interactionsEndpointUrl?: string;
  integrationTypesConfig?: Partial<Record<DiscordApplicationIntegrationType, ApplicationIntegrationTypeConfiguration>>;
  roleConnectionsVerificationUrl: string;
  tags: string[];
  eventWebhooksUrl?: string;
  eventWebhooksStatus: DiscordApplicationEventWebhookStatus;
  eventWebhooksTypes?: DiscordWebhookEventType[];
}

export interface ApplicationIntegrationTypeConfiguration {
  /** Install params for each installation context's default in-app authorization link */
  oauth2InstallParams?: ApplicationInstallParams;
}

export interface ApplicationInstallParams {
  /** Scopes to add the application to the server with */
  scopes: OAuth2Scope[];
  /** Permissions to request for the bot role */
  permissions: bigint;
}

export interface ApplicationCommand extends Transformed<'applicationCommand'> {
  options?: ApplicationCommandOption[];
  description: string;
  guildId?: bigint;
  nameLocalizations?: Localization;
  descriptionLocalizations?: Localization;
  defaultMemberPermissions?: bigint;
  type?: ApplicationCommandTypes;
  version: string;
  id: bigint;
  name: string;
  applicationId: bigint;
  dmPermission: boolean;
}

export interface ApplicationCommandOption extends Transformed<'applicationCommandOption'> {
  /** Value of Application Command Option Type */
  type: ApplicationCommandOptionTypes;
  /**
   * Name of the option
   *
   * @remarks
   * Between 1-32 characters.
   *
   * {@link ApplicationCommandTypes.ChatInput | ChatInput} command names and command option names must match the following regex `^[-_\u02BC\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}$` with the unicode flag set.
   * If there is a lowercase variant of any letters used, you must use those.
   * Characters with no lowercase variants and/or uncased letters are still allowed.
   */
  name: string;
  /** Localization object for the `name` field. Values follow the same restrictions as `name` */
  nameLocalizations?: Localization;
  /**
   * Description of the command option
   *
   * @remarks
   * Between 1-100 characters.
   */
  description: string;
  /** Localization object for the `description` field. Values follow the same restrictions as `description` */
  descriptionLocalizations?: Localization;
  /**
   * If the parameter is required or optional
   *
   * @default false
   */
  required?: boolean;
  /** Choices for `string` and `int` types for the user to pick from */
  choices?: ApplicationCommandOptionChoice[];
  /** If the option is a subcommand or subcommand group type, this nested options will be the parameters */
  options?: ApplicationCommandOption[];
  /** If the option is a channel type, the channels shown will be restricted to these types */
  channelTypes?: ChannelTypes[];
  /** Minimum number desired. */
  minValue?: number;
  /** Maximum number desired. */
  maxValue?: number;
  /** Minimum length desired. */
  minLength?: number;
  /** Maximum length desired. */
  maxLength?: number;
  /** if autocomplete interactions are enabled for this `String`, `Integer`, or `Number` type option */
  autocomplete?: boolean;
  /**
   * The accepted file types for the file upload
   *
   * @remarks
   * Maximum 10 file types.
   *
   * The supported values are `image`, `video`, `audio` or any dot prefixed extension (e.g. `.pdf`).
   *
   * Extensions are case-insensitive and are normalized to lowercase, so `.PDF` and `.pdf` are equivalent.
   *
   * Discord recommends using the provided file groups rather than listing extensions individually.
   * If you do list extensions individually, include `.jpg` for image uploads and both `.mp4` and `.mov` for video uploads,
   * as some mobile clients rely on those extensions.
   *
   * This feature only checks the file extension against the filename and does not inspect the file contents.
   * You are still responsible for validating the actual contents of the file.
   */
  fileTypes?: string[];
}

export interface ApplicationCommandOptionChoice extends Transformed<'applicationCommandOptionChoice'> {
  nameLocalizations?: Localization;
  name: string;
  value: string | number;
}

export interface GuildApplicationCommandPermissions extends Transformed<'guildApplicationCommandPermissions'> {
  id: bigint;
  guildId: bigint;
  applicationId: bigint;
  permissions: ApplicationCommandPermissions[];
}

export interface ApplicationCommandPermissions extends Transformed<'applicationCommandPermissions'> {
  /** The id of the role or user */
  id: bigint;
  /** Role or User */
  type: ApplicationCommandPermissionTypes;
  /** `true` to allow, `false`, to disallow */
  permission: boolean;
}

export interface Attachment extends Transformed<'attachment'> {
  /** Name of file attached */
  filename: string;
  /** The title of the file */
  title?: string;
  /** The attachment's [media type](https://en.wikipedia.org/wiki/Media_type) */
  contentType?: string;
  /** Size of file in bytes */
  size: number;
  /** Source url of file */
  url: string;
  /**
   * A proxied url of file
   *
   * @remarks
   * The proxy url supports images and videos (which have a defined `width` and `height`) as well as audio files, which are passed through unmodified. For all other attachment types, the proxy returns a `415: Unsupported Media Type` error.
   */
  proxyUrl: string;
  /** Attachment id */
  id: bigint;
  /**
   * Description for the file
   *
   * @remarks
   * Maximum 1024 characters.
   */
  description?: string;
  /** Height of file (if image or video) */
  height?: number;
  /** Width of file (if image or video) */
  width?: number;
  /** Thumbhash placeholder (if image or video) */
  placeholder?: string;
  /** Version of the placeholder (if image or video) */
  placeholderVersion?: number;
  /**
   * Whether this attachment is ephemeral.
   *
   * @remarks
   * Ephemeral attachments will automatically be removed after a set period of time. Ephemeral attachments on messages are guaranteed to be available as long as the message itself exists.
   */
  ephemeral?: boolean;
  /** The duration of the audio file for a voice message */
  duration_secs?: number;
  /** A base64 encoded bytearray representing a sampled waveform for a voice message */
  waveform?: string;
  /** Attachment flags combined as a bitfield */
  flags?: AttachmentFlags;
  /** for Clips, array of users who were in the stream */
  clipParticipants?: User[];
  /** for Clips, when the clip was created. ISO8601 timestamp */
  clipCreatedAt?: string;
  /** for Clips, the application in the stream, if recognized */
  application?: Application;
}

export interface AuditLogEntry extends Transformed<'auditLogEntry'> {
  id: bigint;
  userId?: bigint;
  reason?: string;
  changes?: Camelize<DiscordAuditLogChange>[];
  targetId?: bigint;
  actionType: AuditLogEvents;
  options?: OptionalAuditEntryInfo;
}

export interface OptionalAuditEntryInfo extends Transformed<'optionalAuditEntryInfo'> {
  applicationId?: bigint;
  autoModerationRuleName?: string;
  autoModerationRuleTriggerType?: string;
  channelId?: bigint;
  count?: number;
  deleteMemberDays?: number;
  id?: bigint;
  membersRemoved?: number;
  messageId?: bigint;
  roleName?: string;
  type?: number;
  integrationType?: string;
  status?: string;
}

export interface AutoModerationActionExecution extends Transformed<'autoModerationActionExecution'> {
  channelId?: bigint;
  messageId?: bigint;
  alertSystemMessageId?: bigint;
  guildId: bigint;
  userId: bigint;
  content: string;
  action: AutoModerationAction;
  ruleTriggerType: AutoModerationTriggerTypes;
  ruleId: bigint;
  matchedKeyword: string;
  matchedContent: string;
}

export interface AutoModerationAction extends Transformed<'autoModerationAction'> {
  type: AutoModerationActionType;
  metadata?: AutoModerationActionMetadata;
}

export interface AutoModerationActionMetadata extends Transformed<'autoModerationActionMetadata'> {
  customMessage?: string;
  durationSeconds?: number;
  channelId?: bigint;
}

export interface AutoModerationRule extends Transformed<'autoModerationRule'> {
  triggerMetadata?: AutoModerationRuleTriggerMetadata;
  id: bigint;
  name: string;
  guildId: bigint;
  eventType: AutoModerationEventTypes;
  triggerType: AutoModerationTriggerTypes;
  enabled: boolean;
  creatorId: bigint;
  exemptRoles: bigint[];
  exemptChannels: bigint[];
  actions: AutoModerationAction[];
}

export interface AutoModerationRuleTriggerMetadata extends Transformed<'autoModerationRuleTriggerMetadata'> {
  /**
   * Substrings which will be searched for in content.
   *
   * @remarks
   * Only present with {@link AutoModerationTriggerTypes.Keyword} and {@link AutoModerationTriggerTypes.MemberProfile}.
   *
   * Can have up to 1000 elements in the array and each string can have up to 60 characters.
   */
  keywordFilter?: string[];
  /**
   * Regular expression patterns which will be matched against content.
   *
   * @remarks
   * Only present with {@link AutoModerationTriggerTypes.Keyword} and {@link AutoModerationTriggerTypes.MemberProfile}.
   *
   * Only Rust flavored regex is currently supported. Can have up to 10 elements in the array and each string can have up to 260 characters.
   */
  regexPatterns?: string[];
  /**
   * The Discord pre-defined wordsets which will be searched for in content.
   *
   * @remarks
   * Only present with {@link AutoModerationTriggerTypes.KeywordPreset}.
   */
  presets?: DiscordAutoModerationRuleTriggerMetadataPresets[];
  /**
   * The substrings which should not trigger the rule.
   *
   * @remarks
   * Only present with {@link AutoModerationTriggerTypes.Keyword}, {@link AutoModerationTriggerTypes.KeywordPreset} and {@link AutoModerationTriggerTypes.MemberProfile}.
   *
   * When used with {@link AutoModerationTriggerTypes.Keyword} and {@link AutoModerationTriggerTypes.MemberProfile}, there can be up to 100 elements in the array and each string can have up to 60 characters.
   * When used with {@link AutoModerationTriggerTypes.KeywordPreset}, there can be up to 1000 elements in the array and each string can have up to 60 characters.
   */
  allowList?: string[];
  /**
   * Total number of unique role and user mentions allowed per message.
   *
   * @remarks
   * Maximum 50.
   *
   * Only present with {@link AutoModerationTriggerTypes.MentionSpam}.
   */
  mentionTotalLimit?: number;
  /**
   * Whether to automatically detect mention raids.
   *
   * @remarks
   * Only present with {@link AutoModerationTriggerTypes.MentionSpam}.
   */
  mentionRaidProtectionEnabled?: boolean;
}

export interface AvatarDecorationData extends Transformed<'avatarDecorationData'> {
  /** the avatar decoration hash */
  asset: bigint;
  /** id of the avatar decoration's SKU */
  skuId: bigint;
}

export interface Channel extends Transformed<'channel'> {
  /** The id of the channel */
  id: bigint;
  /** The compressed form of all the boolean values on this channel. */
  toggles: ChannelToggles;
  /** The type of channel */
  type: ChannelTypes;
  /** The id of the guild */
  guildId?: bigint;
  /** Sorting position of the channel */
  position?: number;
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
  topic?: string;
  /** The id of the last message sent in this channel (may not point to an existing or valid message) */
  lastMessageId?: bigint;
  /** The bitrate (in bits per second) of the voice or stage channel */
  bitrate?: number;
  /** The user limit of the voice or stage channel */
  userLimit?: number;
  /**
   * Amount of seconds a user has to wait before sending another message
   *
   * @remarks
   * Between 0-21600.
   *
   * Bots, as well as users with the permission `BYPASS_SLOWMODE`, are unaffected.
   */
  rateLimitPerUser?: number;
  /** Id of the creator of the thread */
  ownerId?: bigint;
  /**
   * For guild channels: Id of the parent category for a channel, for threads: id of the text channel this thread was created
   *
   * @remarks
   * Each parent category can contain up to 50 channels.
   */
  parentId?: bigint;
  /** When the last pinned message was pinned. This may be null in events such as GUILD_CREATE when a message is not pinned. */
  lastPinTimestamp?: number;
  /** Voice region id for the voice or stage channel, automatic when set to null */
  rtcRegion?: string;
  /** The camera video quality mode of the voice channel, 1 when not present */
  videoQualityMode?: VideoQualityModes;
  /** An approximate count of messages in a thread, stops counting at 50 */
  messageCount?: number;
  /** An approximate count of users in a thread, stops counting at 50 */
  memberCount?: number;
  /**
   * Thread-specific fields not needed by other channels.
   *
   * @private
   * This field is an internal field, subject to breaking changes.
   */
  internalThreadMetadata?: InternalChannelThreadMetadata;
  member?: ThreadMember;
  /**
   * Default duration for newly created threads, in minutes, to automatically archive the thread after recent activity.
   *
   * @remarks
   * Can be set to: 60, 1440, 4320, 10080.
   */
  defaultAutoArchiveDuration?: number;
  /** computed permissions for the invoking user in the channel, including overwrites, only included when part of the resolved data received on an interaction. This does not include implicit permissions, which may need to be checked separately. */
  permissions?: Permissions;
  /**computed permissions for the bot user in the channel, including overwrites, only included when part of the resolved data received on an interaction. This does not include implicit permissions, which may need to be checked separately */
  appPermissions?: Permissions;
  /** The flags of the channel */
  flags?: number;
  /**
   * Explicit permission overwrites for members and roles
   *
   * @private
   * Use channel.permissionOverwrites. This is for internal use only, and prone to breaking changes.
   */
  internalOverwrites?: bigint[];
  /** The recipients of a group dm */
  recipients?: User[];
  /** Icon hash of the group dm */
  icon?: bigint;
  /** Application id of the group DM creator if it is bot-created */
  applicationId?: bigint;
  /** Number of messages ever sent in a thread, it's similar to `message_count` on message creation, but will not decrement the number when a message is deleted */
  totalMessageSent?: number;
  /** The set of tags that can be used in a `GUILD_FORUM` or a `GUILD_MEDIA` channel */
  availableTags?: ForumTag[];
  /** The IDs of the set of tags that have been applied to a thread in a `GUILD_FORUM` or a `GUILD_MEDIA` channel */
  appliedTags?: bigint[];
  /** The emoji to show in the add reaction button on a thread in a `GUILD_FORUM` or a `GUILD_MEDIA` channel */
  defaultReactionEmoji?: DefaultReactionEmoji;
  /** the initial `rateLimitPerUser` to set on newly created threads in a channel. this field is copied to the thread at creation time and does not live update. */
  defaultThreadRateLimitPerUser?: number;
  /**
   * The default sort order type used to order posts in `GUILD_FORUM` and `GUILD_MEDIA` channels.
   *
   * @remarks
   * A `null` value indicates a preferred sort order hasn't been set by a channel admin.
   *
   * @default null
   */
  defaultSortOrder?: SortOrderTypes | null;
  defaultForumLayout?: ForumLayout;
  /** Whether the channel is age-restricted */
  nsfw: boolean;
  /** Thread-specific fields not needed by other channels */
  threadMetadata?: ChannelThreadMetadata;
  /** When a thread is created this will be true on that channel payload for the thread. */
  newlyCreated: boolean;
  /** When a thread is locked, only users with `MANAGE_THREADS` can unarchive it */
  locked: boolean;
  /** whether non-moderators can add other non-moderators to a thread; only available on private threads */
  invitable: boolean;
  /** Whether the thread is archived */
  archived: boolean;
  /** for group DM channels: whether the channel is managed by an application via the `gdm.join` OAuth2 scope */
  managed: boolean;
  /** Explicit permission overwrites for members and roles. */
  permissionOverwrites: {
    /** Role or user id */
    id: bigint;
    /** Either 0 (role) or 1 (member) */
    type: OverwriteTypes;
    /** Permission bit set */
    allow: bigint;
    /** Permission bit set */
    deny: bigint;
  }[];
}

export interface ChannelMention extends Transformed<'channelMention'> {
  /** Id of the channel */
  id: bigint;
  /** Id of the guild containing the channel */
  guildId: bigint;
  /** The type of channel */
  type: ChannelTypes;
  /** The name of the channel */
  name: string;
}

export interface ForumTag extends Transformed<'forumTag'> {
  /** The id of the tag */
  id: bigint;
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
   * At most one of `emojiId` and `emojiName` may be set.
   */
  emojiId: bigint;
  /** The unicode character of the emoji */
  emojiName: string | null;
}

/**
 * @private
 * This is for internal purposes only, and subject to breaking changes
 */
export interface InternalChannelThreadMetadata {
  /** Timestamp when the thread's archive status was last changed, used for calculating recent activity */
  archiveTimestamp: number;
  /** Timestamp when the thread was created; only populated for threads created after 2022-01-09 */
  createTimestamp?: number;
  /** Duration in minutes to automatically archive the thread after recent activity */
  autoArchiveDuration: 60 | 1440 | 4320 | 10080;
}

export interface ChannelThreadMetadata {
  /** Timestamp when the thread's archive status was last changed, used for calculating recent activity */
  archiveTimestamp?: number;
  /** Timestamp when the thread was created; only populated for threads created after 2022-01-09 */
  createTimestamp?: number;
  /** Duration in minutes to automatically archive the thread after recent activity */
  autoArchiveDuration?: 60 | 1440 | 4320 | 10080;
  /** When a thread is locked, only users with `MANAGE_THREADS` can unarchive it */
  locked: boolean;
  /** whether non-moderators can add other non-moderators to a thread; only available on private threads */
  invitable: boolean;
  /** Whether the thread is archived */
  archived: boolean;
}

export interface Component extends Transformed<'component'> {
  /** component type */
  type: MessageComponentTypes;
  /**
   * A developer-defined identifier for the component
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId?: string;
  /**
   * Whether this component is required to be filled
   *
   * @default true
   */
  required?: boolean;
  /**
   * Whether the component is disabled
   *
   * @default false
   */
  disabled?: boolean;
  /** For different styles/colors of the buttons, text inputs and menu action items */
  style?: ButtonStyles | TextStyles | MenuActionItemStyles;
  /**
   * Text that appears on the button
   *
   * @remarks
   * Maximum 80 characters.
   */
  label?: string;
  /**
   * The dev-define value of the option; or boolean for checkbox response; or RGB integer for color picker response.
   *
   * @remarks
   * Maximum 100 characters for select or 4000 for input.
   */
  value?: string | boolean | number;
  /** Emoji object that includes fields of name, id, and animated supporting unicode and custom emojis. */
  emoji?: Partial<Pick<Emoji, 'id' | 'name' | 'animated' | typeof TransformerSymbol>>;
  /** optional url for link-style buttons and menu action items that can navigate a user to the web. Only Link buttons and Link menu action items can have a url */
  url?: string;
  /** List of channel types to include in a channel select menu options list */
  channelTypes?: ChannelTypes[];
  /**
   * The string select options or the radio or checkbox group options
   *
   * @remarks
   * Maximum 25 items for string selects.
   */
  options?: SelectOption[] | RadioGroupOption[] | CheckboxGroupOption[];
  /**
   * A custom placeholder text if nothing is selected.
   *
   * @remarks
   * Maximum 150 characters.
   */
  placeholder?: string;
  /**
   * The minimum number of items that must be selected.
   *
   * @remarks
   * Between 0-25.
   *
   * @default 1
   */
  minValues?: number;
  /**
   * The maximum number of items that can be selected.
   *
   * @remarks
   * Between 1-25.
   *
   * @default 1
   */
  maxValues?: number;
  /**
   * The minimum input length for a text input.
   *
   * @remarks
   * Between 0-4000.
   */
  minLength?: number;
  /**
   * The maximum input length for a text input.
   *
   * @remarks
   * Between 1-4000.
   */
  maxLength?: number;
  /** a list of child components */
  components?: Component[];
  /**
   * List of default values for auto-populated select menu components
   *
   * @remarks
   * The number of default values must be in the range defined by `minValues` and `maxValues`.
   */
  defaultValues?: ComponentDefaultValue[];
  /** Identifier for a purchasable SKU, only available when using premium-style buttons */
  skuId?: bigint;
  /** Optional identifier for component */
  id?: number;
  /** A thumbnail, a button or an overflow menu component, with a future possibility of adding more compatible components */
  accessory?: Component;
  /**
   * Text that will be displayed similar to a message
   *
   * @remarks
   * Maximum 4000 characters.
   */
  content?: string;
  /** Alt text for the media */
  description?: string;
  /**
   * Whether the thumbnail should be a spoiler (or blurred out).
   *
   * @default false
   */
  spoiler?: boolean;
  /**
   * Media gallery items or collapsible items
   *
   * @remarks
   * Between 1-10 items.
   */
  items?: MediaGalleryItem[] | CollapsibleItem[];
  /**
   * Whether a visual divider should be displayed in the component.
   *
   * @default true
   */
  divider?: boolean;
  /**
   * Size of separator padding — `1` for small padding, `2` for large padding.
   *
   * @default 1
   */
  spacing?: SeparatorSpacingSize;
  /** This unfurled media item is unique in that it only supports attachment references using the attachment://<filename> syntax */
  file?: UnfurledMediaItem;
  /** This unfurled media item is unique in that it only supports attachment references using the attachment://<filename> syntax */
  media?: UnfurledMediaItem;
  /** Color for the accent on the container as RGB from 0x000000 to 0xFFFFFF */
  accentColor?: number;
  /** The name of the file. This field is ignored and provided by the API as part of the response */
  name?: string;
  /**
   * The size of the file in bytes, or the {@link ThumbnailSizes | size} of the thumbnail
   *
   * @remarks
   * For files, this field is ignored and provided by the API as part of the response.
   */
  size?: number | ThumbnailSizes;
  /** The component within the label */
  component?: Component;
  /** The text of the selected options */
  values?: string[];
  /** Whether the checkbox is selected by default (Checkbox component), or the color that is pre-selected when the modal opens (Color Picker component). */
  default?: boolean | number;
  /** Resolved entities from selected options */
  resolved?: InteractionDataResolved;
  /**
   * The accepted file types for the file upload
   *
   * @remarks
   * Maximum 10 file types.
   *
   * The supported values are `image`, `video`, `audio` or any dot prefixed extension (e.g. `.pdf`).
   *
   * Extensions are case-insensitive and are normalized to lowercase, so `.PDF` and `.pdf` are equivalent.
   *
   * Discord recommends using the provided file groups rather than listing extensions individually.
   * If you do list extensions individually, include `.jpg` for image uploads and both `.mp4` and `.mov` for video uploads,
   * as some mobile clients rely on those extensions.
   *
   * This feature only checks the file extension against the filename and does not inspect the file contents.
   * You are still responsible for validating the actual contents of the file.
   */
  fileTypes?: string[];
  /**
   * Overflow menu groups
   *
   * @remarks
   * Between 1-8 groups.
   */
  groups?: OverflowMenuGroup[];
}

export interface UnfurledMediaItem extends Transformed<'unfurledMediaItem'> {
  /** Supports arbitrary urls and attachment://<filename> references */
  url: string;
  /** The proxied url of the media item. This field is ignored and provided by the API as part of the response */
  proxyUrl?: string;
  /** The height of the media item. This field is ignored and provided by the API as part of the response */
  height?: number | null;
  /** The width of the media item. This field is ignored and provided by the API as part of the response */
  width?: number | null;
  /** Thumbhash placeholder if image or video. This field is ignored and provided by the API as part of the response */
  placeholder?: string;
  /** Version of the placeholder (if image or video). This field is ignored and provided by the API as part of the response */
  placeholderVersion?: number;
  /** The media type of the content. This field is ignored and provided by the API as part of the response */
  contentType?: string;
  /**
   * Unfurled media item flags combined as a bitfield
   *
   * @remarks
   * This field is ignored and provided by the API as part of the response.
   *
   * @see {@link DiscordUnfurledMediaItemFlags}
   */
  flags?: ToggleBitfield;
  /** Results of Discord's content scanning, if the media item has been scanned */
  contentScanMetadata?: DiscordContentScanMetadata;
  /** The id of the uploaded attachment. Only present if the media was uploaded as an attachment. This field is ignored and provided by the API as part of the response */
  attachmentId?: bigint;
}

export interface MediaGalleryItem extends Transformed<'mediaGalleryItem'> {
  /** A url or attachment */
  media: UnfurledMediaItem;
  /** Alt text for the media */
  description?: string;
  /**
   * Whether the media should be a spoiler (or blurred out).
   *
   * @default false
   */
  spoiler?: boolean;
}

export interface CollapsibleItem extends Transformed<'collapsibleItem'> {
  /** Text displayed for the item */
  label: string;
  /** Text displayed below the label */
  description?: string;
  /**
   * Whether the item is expanded when the message is first displayed
   *
   * @default false
   */
  expanded?: boolean;
  /** Components shown when the item is expanded */
  components: Component[];
}

export interface OverflowMenuGroup extends Transformed<'overflowMenuGroup'> {
  /** Header text displayed above the group */
  label?: string;
  /** Menu Action Items */
  components: Component[];
}

export interface ComponentDefaultValue {
  /** ID of a user, role, or channel */
  id: bigint;
  /** Type of value that id represents. */
  type: 'user' | 'role' | 'channel';
}

export interface Embed extends Transformed<'embed'> {
  description?: string;
  type?: EmbedTypes;
  url?: string;
  image?: EmbedImage;
  video?: EmbedVideo;
  audio?: EmbedAudio;
  title?: string;
  timestamp?: number;
  color?: number;
  footer?: EmbedFooter;
  thumbnail?: EmbedImage;
  provider?: EmbedProvider;
  author?: EmbedAuthor;
  fields?: EmbedField[];
  components?: Component[];
  /** @see {@link DiscordEmbedFlags} */
  flags?: ToggleBitfield;
}

export interface EmbedImage extends Transformed<'embedImage'> {
  proxyUrl?: string;
  height?: number;
  width?: number;
  url: string;
  contentType?: string;
  placeholder?: string;
  placeholderVersion?: number;
  description?: string;
  /**
   * Embed media flags combined as a bitfield
   *
   * @see {@link DiscordEmbedMediaFlags}
   */
  flags?: ToggleBitfield;
}

export interface EmbedVideo extends Transformed<'embedVideo'> {
  url?: string;
  proxyUrl?: string;
  height?: number;
  width?: number;
  contentType?: string;
  placeholder?: string;
  placeholderVersion?: number;
  description?: string;
  /**
   * Embed media flags combined as a bitfield
   *
   * @see {@link DiscordEmbedMediaFlags}
   */
  flags?: ToggleBitfield;
}

export interface EmbedAudio extends Transformed<'embedAudio'> {
  url?: string;
  proxyUrl?: string;
  contentType?: string;
  description?: string;
}

export interface EmbedFooter extends Transformed<'embedFooter'> {
  iconUrl?: string;
  proxyIconUrl?: string;
  text: string;
}

export interface EmbedProvider {
  name?: string;
  url?: string;
}

export interface EmbedAuthor extends Transformed<'embedAuthor'> {
  url?: string;
  iconUrl?: string;
  proxyIconUrl?: string;
  name: string;
}

export interface EmbedField {
  inline?: boolean;
  name: string;
  value: string;
}

export interface Emoji extends Transformed<'emoji'> {
  /** Emoji name (can only be null in reaction emoji objects) */
  name?: string;
  /** Emoji id */
  id?: bigint;
  /** Roles allowed to use this emoji */
  roles?: bigint[];
  /** User that created this emoji */
  user?: User;
  /** Whether this emoji must be wrapped in colons */
  requireColons?: boolean;
  /** Whether this emoji is managed */
  managed?: boolean;
  /** Whether this emoji is animated */
  animated?: boolean;
  /** Whether this emoji can be used, may be false due to loss of Server Boosts */
  available?: boolean;
  toggles: EmojiToggles;
}

export interface DefaultReactionEmoji extends Transformed<'defaultReactionEmoji'> {
  /** The id of a guild's custom emoji */
  emojiId: bigint;
  /** The unicode character of the emoji */
  emojiName?: string;
}

export interface Entitlement extends Transformed<'entitlement'> {
  /** ID of the entitlement */
  id: bigint;
  /** ID of the SKU */
  skuId: bigint;
  /** ID of the user that is granted access to the entitlement's sku */
  userId?: bigint;
  /** ID of the guild that is granted access to the entitlement's sku */
  guildId?: bigint;
  /** ID of the parent application */
  applicationId: bigint;
  /** Type of entitlement */
  type: DiscordEntitlementType;
  /** Entitlement was deleted */
  deleted: boolean;
  /** Start date at which the entitlement is valid. */
  startsAt?: number;
  /** Date at which the entitlement is no longer valid. */
  endsAt?: number;
  /** For consumable items, whether or not the entitlement has been consumed */
  consumed?: boolean;
}

export interface GetGatewayBot extends Transformed<'gatewayBot'> {
  url: string;
  shards: number;
  sessionStartLimit: SessionStartLimit;
}

export interface SessionStartLimit extends Transformed<'sessionStartLimit'> {
  total: number;
  remaining: number;
  resetAfter: number;
  maxConcurrency: number;
}

export interface Guild extends Transformed<'guild'> {
  /**
   * Guild name
   *
   * @remarks
   * Between 2-100 characters, excluding trailing and leading whitespace.
   */
  name: string;
  /** True if the user is the owner of the guild */
  owner?: boolean;
  /** Afk timeout in seconds */
  afkTimeout: number;
  /** True if the server widget is enabled */
  widgetEnabled?: boolean;
  /** Verification level required for the guild */
  verificationLevel: VerificationLevels;
  /** Default message notifications level */
  defaultMessageNotifications: DefaultMessageNotificationLevels;
  /** Explicit content filter level */
  explicitContentFilter: ExplicitContentFilterLevels;
  /** Enabled guild features */
  features: GuildFeatureKeys[];
  /** Required MFA level for the guild */
  mfaLevel: MfaLevels;
  /** System channel flags */
  systemChannelFlags: SystemChannelFlags;
  /** True if this is considered a large guild */
  large?: boolean;
  /** True if this guild is unavailable due to an outage */
  unavailable?: boolean;
  /** Total number of members in this guild */
  memberCount: number;
  /**
   * The maximum number of presences for the guild
   *
   * @remarks
   * This is `undefined` apart from the largest of guilds, as Discord returns `null` for all others.
   */
  maxPresences?: number;
  /** The maximum number of members for the guild */
  maxMembers?: number;
  /** The vanity url code for the guild */
  vanityUrlCode?: string;
  /** The description of a guild */
  description?: string;
  toggles: GuildToggles;
  shardId: number;
  /** Premium tier (Server Boost level) */
  premiumTier: PremiumTiers;
  /** The number of boosts this guild currently has */
  premiumSubscriptionCount?: number;
  /** The maximum amount of users in a video channel */
  maxVideoChannelUsers?: number;
  /** Maximum amount of users in a stage video channel */
  maxStageVideoChannelUsers?: number;
  /** Approximate number of members in this guild, returned from the GET /guilds/id endpoint when with_counts is true */
  approximateMemberCount?: number;
  /** Approximate number of non-offline members in this guild, returned from the GET /guilds/id endpoint when with_counts is true */
  approximatePresenceCount?: number;
  /** Guild NSFW level */
  nsfwLevel: GuildAgeRestrictionLevel;
  /** Whether the guild has the boost progress bar enabled */
  premiumProgressBarEnabled: boolean;
  /** Guild id */
  id: bigint;
  /** Icon hash */
  icon?: bigint;
  /** Icon hash, returned when in the template object */
  iconHash?: bigint;
  /** Splash hash */
  splash?: bigint;
  /** Discovery splash hash; only present for guilds with the "DISCOVERABLE" feature */
  discoverySplash?: bigint;
  /** Id of the owner */
  ownerId: bigint;
  /** Total permissions for the user in the guild (excludes overwrites and implicit permissions) */
  permissions: bigint;
  /** Id of afk channel */
  afkChannelId?: bigint;
  /** The channel id that the widget will generate an invite to, or null if set to no invite */
  widgetChannelId?: bigint;
  /** Roles in the guild */
  roles: Collection<bigint, Role>;
  /** Custom guild emojis */
  emojis: Collection<bigint, Emoji>;
  /** Application id of the guild creator if it is bot-created */
  applicationId?: bigint;
  /** The id of the channel where guild notices such as welcome messages and boost events are posted */
  systemChannelId?: bigint;
  /** The id of the channel where community guilds can display rules and/or guidelines */
  rulesChannelId?: bigint;
  /** When this guild was joined at */
  joinedAt?: number;
  /** States of members currently in voice channels; lacks the guild_id key */
  voiceStates: Collection<bigint, VoiceState>;
  /** Users in the guild */
  members: Collection<bigint, Member>;
  /** Channels in the guild */
  channels: Collection<bigint, Channel>;
  /** All active threads in the guild that the current user has permission to view */
  threads: Collection<bigint, Channel>;
  /** Presences of the members in the guild, will only include non-offline members if the size is greater than large threshold */
  presences?: Partial<PresenceUpdate>[];
  /** Banner hash */
  banner?: bigint;
  /**
   * The preferred locale of a Community guild; used in server discovery and notices from Discord
   *
   * @default "en-US"
   */
  preferredLocale: string;
  /** The id of the channel where admins and moderators of Community guilds receive notices from Discord */
  publicUpdatesChannelId?: bigint;
  /** The welcome screen of a Community guild, shown to new members, returned in an Invite's guild object */
  welcomeScreen?: WelcomeScreen;
  /** Stage instances in the guild */
  stageInstances?: StageInstance[];
  /** Custom guild stickers */
  stickers?: Collection<bigint, Sticker>;
  /** The id of the channel where admins and moderators of Community guilds receive safety alerts from Discord */
  safetyAlertsChannelId?: bigint;
  /** The incidents data for this guild */
  incidentsData: IncidentsData;
}

export interface IncidentsData extends Transformed<'incidentsData'> {
  /** When invites get enabled again */
  invitesDisabledUntil?: number;
  /** When direct messages get enabled again */
  dmsDisabledUntil?: number;
  /** When the dm spam was detected */
  dmSpamDetectedAt?: number;
  /** When the raid was detected */
  raidDetectedAt?: number;
}

export interface Integration extends Transformed<'integration'> {
  user?: User;
  enabled?: boolean;
  syncing?: boolean;
  roleId?: bigint;
  enableEmoticons?: boolean;
  expireBehavior?: IntegrationExpireBehaviors;
  expireGracePeriod?: number;
  syncedAt?: number;
  subscriberCount?: number;
  revoked?: boolean;
  application?: IntegrationApplication;
  id: bigint;
  name: string;
  guildId: bigint;
  type: 'twitch' | 'youtube' | 'discord' | 'guild_subscription';
  account: IntegrationAccount;
  scopes: OAuth2Scope[];
}

export interface IntegrationApplication extends Transformed<'integrationApplication'> {
  bot?: User;
  icon?: bigint;
  id: bigint;
  name: string;
  description: string;
}

export interface IntegrationAccount extends Transformed<'integrationAccount'> {
  id: string;
  name: string;
}

export interface Interaction extends Transformed<'interaction'> {
  /** The bot object */
  bot: Bot;
  /** Whether or not this interaction has been responded to. */
  acknowledged: boolean;
  /** Id of the interaction */
  id: bigint;
  /** Id of the application this interaction is for */
  applicationId: bigint;
  /** The type of interaction */
  type: InteractionTypes;
  /** Guild that the interaction was sent from */
  guild?: Partial<Guild>;
  /** The guild it was sent from */
  guildId?: bigint;
  /** The channel it was sent from */
  channel: Partial<Channel>;
  /**
   * The ID of channel it was sent from
   *
   * @remarks
   * It is recommended that you begin using this channel field to identify the source channel of the interaction as they may deprecate the existing channel_id field in the future.
   */
  channelId?: bigint;
  /** Guild member data for the invoking user, including permissions */
  member?: Member;
  /** User object for the invoking user, if invoked in a DM */
  user: User;
  /** A continuation token for responding to the interaction */
  token: string;
  /** Read-only property, always `1` */
  version: 1;
  /** For components or modals triggered by components, the message they were attached to */
  message?: Message;
  /** the command data payload */
  data?: InteractionData;
  locale?: string;
  /** The guild's preferred locale, if invoked in a guild */
  guildLocale?: string;
  /** For monetized apps, any entitlements for the invoking user, representing access to premium SKUs */
  entitlements: Entitlement[];
  /** The computed permissions for a bot or app in the context of a specific interaction (including channel overwrites) */
  appPermissions: bigint;
  /** Mapping of installation contexts that the interaction was authorized for to related user or guild IDs. */
  authorizingIntegrationOwners: Partial<Record<DiscordApplicationIntegrationType, bigint>>;
  /** Context where the interaction was triggered from */
  context?: DiscordInteractionContextType;
  /** Attachment size limit in bytes */
  attachmentSizeLimit: number;
  /**
   * Sends a response to an interaction.
   *
   * @remarks
   * If you did not provide a response type, this will send a ChannelMessageWithSource, ApplicationCommandAutocompleteResult or Modal response based on the type of the interaction you are responding to.
   *
   * If the interaction has been already acknowledged, indicated by {@link Interaction.acknowledged}, it will send a followup message instead.
   */
  respond: (
    response: string | InteractionCallbackData,
    options?: { isPrivate?: boolean; withResponse?: boolean; type?: InteractionResponseTypes },
  ) => Promise<Message | InteractionCallbackResponse | void>;
  /** Sends a followup message to an interaction. */
  sendFollowupMessage: (response: string | InteractionCallbackData) => Promise<Message>;
  /**
   * Edit the original response of an interaction or a followup if the message id is provided.
   *
   * @remarks
   * This will edit the original interaction response or, if the interaction has not yet been acknowledged and the type of the interaction is MessageComponent it will instead send a UpdateMessage response instead.
   */
  edit: (
    response: string | InteractionCallbackData,
    messageId?: BigString,
    options?: InteractionCallbackOptions,
  ) => Promise<Message | InteractionCallbackResponse | void>;
  /**
   * Defer the interaction for updating the referenced message at a later time with {@link edit}.
   *
   * @remarks
   * This will send a DeferredUpdateMessage response.
   */
  deferEdit: (options?: InteractionCallbackOptions) => Promise<InteractionCallbackResponse | void>;
  /**
   * Defer the interaction for updating the response at a later time with {@link edit}.
   *
   * @remarks
   * This will send a DeferredChannelMessageWithSource response.
   */
  defer: (isPrivate?: boolean, options?: InteractionCallbackOptions) => Promise<InteractionCallbackResponse | void>;
  /** Delete the original interaction response or a followup if the message id is provided. */
  delete: (messageId?: BigString) => Promise<void>;
}

export interface InteractionCallbackResponse extends Transformed<'interactionCallbackResponse'> {
  /** The interaction object associated with the interaction response */
  interaction: InteractionCallback;
  /** The resource that was created by the interaction response. */
  resource?: InteractionResource;
}

export interface InteractionCallback extends Transformed<'interactionCallback'> {
  id: bigint;
  type: InteractionTypes;
  /** Instance ID of the Activity if one was launched or joined */
  activityInstanceId?: string;
  /** ID of the message that was created by the interaction */
  responseMessageId?: bigint;
  /** Whether or not the message is in a loading state */
  responseMessageLoading?: boolean;
  /** Whether or not the response message was ephemeral */
  responseMessageEphemeral?: boolean;
}

export interface InteractionResource extends Transformed<'interactionResource'> {
  type: InteractionResponseTypes;
  /**
   * Represents the Activity launched by this interaction.
   *
   * @remarks
   * Only present if type is `LAUNCH_ACTIVITY`.
   */
  activityInstance?: DiscordActivityInstanceResource;
  /**
   * Message created by the interaction.
   *
   * @remarks
   * Only present if type is either `CHANNEL_MESSAGE_WITH_SOURCE` or `UPDATE_MESSAGE`.
   */
  message?: Message;
}

export interface InteractionData extends Transformed<'interactionData'> {
  type?: ApplicationCommandTypes;
  componentType?: MessageComponentTypes;
  customId?: string;
  components?: Component[];
  values?: string[];
  name: string;
  resolved?: InteractionDataResolved;
  options?: InteractionDataOption[];
  id?: bigint;
  targetId?: bigint;
}

export interface InteractionDataResolved extends Transformed<'interactionDataResolved'> {
  messages?: Collection<bigint, Partial<Message>>;
  users?: Collection<bigint, User>;
  members?: Collection<bigint, Omit<Member, 'user' | 'deaf' | 'mute'>>;
  roles?: Collection<bigint, Role>;
  channels?: Collection<bigint, Pick<Channel, InteractionResolvedDataChannelKeys>>;
  attachments?: Collection<bigint, Attachment>;
}

export interface InteractionDataOption extends Transformed<'interactionDataOption'> {
  name: string;
  type: ApplicationCommandOptionTypes;
  value?: string | number | boolean;
  options?: InteractionDataOption[];
  focused?: boolean;
}

export interface Invite extends Transformed<'invite'> {
  /** The type of invite */
  type: DiscordInviteType;
  /** The channel the invite is for */
  channelId: bigint;
  /** The unique invite code */
  code: string;
  /** The time at which the invite was created */
  createdAt: number;
  /** The guild of the invite */
  guildId?: bigint;
  /** The user that created the invite */
  inviter?: User;
  /** How long the invite is valid for (in seconds) */
  maxAge: number;
  /** The maximum number of times the invite can be used */
  maxUses: number;
  /** The type of target for this voice channel invite */
  targetType?: TargetTypes;
  /** The target user for this invite */
  targetUser?: User;
  /** The embedded application to open for this voice channel embedded application invite */
  targetApplication?: Partial<Application>;
  /** Whether or not the invite is temporary (invited users will be kicked on disconnect unless they're assigned a role) */
  temporary: boolean;
  /** How many times the invite has been used */
  uses: number;
  /** Approximate count of online members (only present when target_user is set) */
  approximateMemberCount: number;
  /** The expiration date of this invite, returned from the GET /invites/code endpoint when with_expiration is true */
  expiresAt?: number;
  /** guild scheduled event data */
  guildScheduledEvent?: ScheduledEvent;
  /** Approximate count of online members (only present when target_user is set) */
  approximatePresenceCount?: number;
  /** Guild invite flags for guild invites. */
  flags?: ToggleBitfield;
  /**
   * The roles assigned to the user upon accepting the invite
   */
  roles?: Pick<Role, 'id' | 'name' | 'position' | 'color' | 'colors' | 'icon' | 'unicodeEmoji' | typeof TransformerSymbol>[];
}

export interface Member extends Transformed<'member'> {
  /** The user id of the member. */
  id: bigint;
  /** The compressed form of all the boolean values on this user. */
  toggles?: MemberToggles;
  /**
   * The guild id where this member is.
   *
   * @remarks
   * This will always be present unless the member object is from thread member object.
   */
  guildId?: bigint;
  /** The user this guild member represents */
  user?: User;
  /** This user's guild nickname */
  nick?: string;
  /** The member's custom avatar for this server. */
  avatar?: bigint;
  /** The member's custom banner for this server. */
  banner?: bigint;
  /** Array of role object ids */
  roles: bigint[];
  /** When the user joined the guild */
  joinedAt?: number;
  /** When the user started boosting the guild */
  premiumSince?: number;
  /** The permissions this member has in the guild. Only present on interaction events. */
  permissions?: Permissions;
  /** when the user's timeout will expire and the user will be able to communicate in the guild again (set null to remove timeout), null or a time in the past if the user is not timed out */
  communicationDisabledUntil?: number;
  /** data for the member's guild avatar decoration */
  avatarDecorationData: AvatarDecorationData;
  /** Whether the user is deafened in voice channels */
  deaf?: boolean;
  /** Whether the user is muted in voice channels */
  mute?: boolean;
  /** Whether the user has not yet passed the guild's Membership Screening requirements */
  pending?: boolean;
  /** Member has left and rejoined the guild */
  didRejoin?: boolean;
  /** Member has completed onboarding */
  startedOnboarding?: boolean;
  /** Member is exempt from guild verification requirements */
  bypassesVerification?: boolean;
  /** Member has started onboarding */
  completedOnboarding?: boolean;
  /** Guild member flags */
  flags: number;
  /** Data for the member's collectibles */
  collectibles?: Collectibles;
}

export interface Message extends Transformed<'message'> {
  /** Sent with Rich Presence-related chat embeds */
  activity?: MessageActivity;
  /** Sent with Rich Presence-related chat embeds */
  application?: Partial<Application>;
  /** If the message is an Interaction or application-owned webhook, this is the id of the application */
  applicationId?: bigint;
  /** Any attached files on this message. */
  attachments?: Attachment[];
  /** The author of this message (not guaranteed to be a valid user) Note: The author object follows the structure of the user object, but is only a valid user in the case where the message is generated by a user or bot user. If the message is generated by a webhook, the author object corresponds to the webhook's id, username, and avatar. You can tell if a message is generated by a webhook by checking for the webhook_id on the message object. */
  author: User;
  /** id of the channel the message was sent in */
  channelId: bigint;
  /** The components related to this message */
  components: Component[];
  /** Contents of the message */
  content: string;
  /** The timestamp in milliseconds when this message was edited last. */
  editedTimestamp?: number;
  /** Any embedded content */
  embeds?: Embed[];
  /** id of the guild the message was sent in Note: For MESSAGE_CREATE and MESSAGE_UPDATE events, the message object may not contain a guild_id or member field since the events are sent directly to the receiving user and the bot who sent the message, rather than being sent through the guild like non-ephemeral messages. */
  guildId?: bigint;
  /** id of the message */
  id: bigint;
  /** sent if the message is sent as a result of an interaction */
  interactionMetadata?: MessageInteractionMetadata;
  /**
   * Sent if the message is a response to an Interaction
   *
   * @deprecated
   * Deprecated in favor of {@link interactionMetadata}
   */
  interaction?: MessageInteraction;
  member?: Member;
  /** Users specifically mentioned in the message Note: The user objects in the mentions array will only have the partial member field present in MESSAGE_CREATE and MESSAGE_UPDATE events from text-based guild channels. */
  mentions?: User[];
  /** The type of channel the message was sent in. Only present when received from the gateway MESSAGE_CREATE event */
  channelType?: ChannelTypes;
  /**
   * Channels specifically mentioned in this message
   *
   * @remarks
   * Note: Not all channel mentions in a message will appear in `mentionChannels`.
   *
   * Only textual channels that are visible to everyone in a discoverable guild will ever be included.
   * Only crossposted messages (via Channel Following) currently include `mentionChannels` at all.
   *
   * If no mentions in the message meet these requirements, this field will not be sent.
   */
  mentionChannels?: ChannelMention[];
  /** Roles specifically mentioned in this message */
  mentionedRoleIds?: bigint[];
  /** Data showing the source of a crossposted channel follow add, pin or reply message */
  messageReference?: MessageReference;
  /**
   * The message associated with the `message_reference`
   *
   * @remarks
   * This field is only returned for messages with a `type` of `19` (REPLY), `21` (THREAD_STARTER_MESSAGE), or `23` (CONTEXT_MENU_COMMAND). If the message is one of these but the `referenced_message` field is not present, the backend did not attempt to fetch the message that was being replied to, so its state is unknown. If the field exists but is null, the referenced message was deleted or, for a `THREAD_STARTER_MESSAGE`, is unavailable to the requester.
   */
  referencedMessage?: Message;
  /** The message associated with the `message_reference`. This is a minimal subset of fields in a message (e.g. `author` is excluded.)  */
  messageSnapshots?: MessageSnapshot[];
  nonce?: string | number;
  /** Reactions on this message. */
  reactions?: Reaction[];
  /** Sent if the message contains stickers */
  stickerItems?: Pick<Sticker, 'id' | 'name' | 'formatType'>[];
  /** Type of message */
  type: MessageTypes;
  /** The thread that was started from this message, includes thread member object */
  thread?: Channel;
  /** If the message is generated by a webhook, this is the webhook's id */
  webhookId?: bigint;
  /** A poll! */
  poll?: Poll;
  /** The call associated with the message */
  call?: MessageCall;
  /** The custom client-side theme shared via the message */
  sharedClientTheme?: SharedClientTheme;
  /** The user who triggered this message if not the `author`, e.g. the user who added the bot for a bot join message */
  actor?: User;
  /** Holds all the boolean values on this message. */
  bitfield?: ToggleBitfield;
  /** Whether this message has been published to subscribed channels (via Channel Following) */
  crossposted: boolean;
  /** Whether this message is only visible to the user who invoked the Interaction */
  ephemeral: boolean;
  /** Whether this message failed to mention some roles and add their members to the thread */
  failedToMentionSomeRolesInThread: boolean;
  /** Message flags combined as a bitfield */
  flags?: ToggleBitfield;
  /** Whether this message has an associated thread, with the same id as the message */
  hasThread: boolean;
  /** Whether this message originated from a message in another channel (via Channel Following) */
  isCrosspost: boolean;
  /** Whether this message is an Interaction Response and the bot is "thinking" */
  loading: boolean;
  /** The ids of the users who were mentioned in this message. */
  mentionedUserIds: bigint[];
  /** Whether this message mentions everyone */
  mentionEveryone: boolean;
  /** Whether this message is pinned */
  pinned: boolean;
  /** Whether the source message for this crosspost has been deleted (via Channel Following) */
  sourceMessageDeleted: boolean;
  /** Whether do not include any embeds when serializing this message */
  suppressEmbeds: boolean;
  /** Whether this message will not trigger push and desktop notifications */
  suppressNotifications: boolean;
  /** The timestamp in milliseconds when this message was created */
  timestamp: number;
  /** Whether this was a TTS message. */
  tts: boolean;
  /** Whether this message came from the urgent message system */
  urgent: boolean;
  /** data for users, members, channels, and roles referenced in this message */
  resolved?: InteractionDataResolved;
}

export interface MessageActivity extends Transformed<'messageActivity'> {
  /** Type of message activity */
  type: MessageActivityTypes;
  /** party_id from a Rich Presence event */
  partyId?: string;
}

export interface MessageInteraction extends Transformed<'messageInteraction'> {
  /** Id of the interaction */
  id: bigint;
  /** The member who invoked the interaction in the guild */
  member?: Member;
  /** The name of the ApplicationCommand including the name of the subcommand/subcommand group */
  name: string;
  /** The type of interaction */
  type: InteractionTypes;
  /** The user who invoked the interaction */
  user: User;
}

export interface MessageReference extends Transformed<'messageReference'> {
  /** id of the originating message's channel Note: channel_id is optional when creating a reply, but will always be present when receiving an event/response that includes this data model. */
  channelId?: bigint;
  /** id of the originating message's guild */
  guildId?: bigint;
  /** id of the originating message */
  messageId?: bigint;
  /** Type of reference */
  type?: DiscordMessageReferenceType;
  /**
   * When sending, whether to error if the referenced message doesn't exist instead of sending as a normal (non-reply) message
   *
   * @default true
   */
  failIfNotExists?: boolean;
}

export interface MessageSnapshot extends Transformed<'messageSnapshot'> {
  /** Minimal subset of fields in the forwarded message */
  message: Pick<
    Message,
    | 'type'
    | 'content'
    | 'embeds'
    | 'attachments'
    | 'timestamp'
    | 'editedTimestamp'
    | 'flags'
    | 'mentions'
    | 'mentionedRoleIds'
    | 'stickerItems'
    | 'components'
    | typeof TransformerSymbol
  >;
}

export interface MessageInteractionMetadata extends Transformed<'messageInteractionMetadata'> {
  /** Id of the interaction */
  id: bigint;
  /** The type of interaction */
  type: InteractionTypes;
  /** User who triggered the interaction */
  user: User;
  /** IDs for installation context(s) related to an interaction */
  authorizingIntegrationOwners: Partial<Record<DiscordApplicationIntegrationType, bigint>>;
  /** ID of the original response message, present only on follow-up messages */
  originalResponseMessageId?: bigint;
  /**
   * The user the command was run on, present only on user command interactions
   *
   * @remarks
   * Only present when the interaction metadata is about an application command.
   */
  targetUser?: User;
  /**
   * The ID of the message the command was run on, present only on message command interactions. The original response message will also have message_reference and referenced_message pointing to this message.
   *
   * @remarks
   * Only present when the interaction metadata is about an application command.
   */
  targetMessageId?: bigint;
  /**
   * ID of the message that contained interactive component, present only on messages created from component interactions
   *
   * @remarks
   * Only present when the interaction metadata is about a message component.
   */
  interactedMessageId?: bigint;
  /**
   * Metadata for the interaction that was used to open the modal, present only on modal submit interactions
   *
   * @remarks
   * Only present when the interaction metadata is about a modal submit.
   */
  triggeringInteractionMetadata?: MessageInteractionMetadata;
}

export interface MessageCall extends Transformed<'messageCall'> {
  /** Array of user object ids that participated in the call */
  participants: bigint[];
  /** Time when call ended */
  endedTimestamp: number;
}

export interface MessagePin extends Transformed<'messagePin'> {
  /** the time the message was pinned */
  pinnedAt: number;
  /** the pinned message */
  message: Message;
}

export interface SharedClientTheme extends Transformed<'sharedClientTheme'> {
  /**
   * The hexadecimal-encoded colors of the theme
   *
   * @remarks
   * Maximum 5.
   */
  colors: string[];
  /**
   * The direction of the theme's colors
   *
   * @remarks
   * Maximum 360.
   */
  gradientAngle: number;
  /**
   * The intensity of the theme's colors
   *
   * @remarks
   * Maximum 100.
   */
  baseMix: number;
  /** The mode of the theme */
  baseTheme?: DiscordBaseTheme;
}

export interface Reaction {
  /** Whether the current user reacted using this emoji */
  me: boolean;
  /** Whether the current user super-reacted using this emoji */
  meBurst: boolean;
  /** Times this emoji has been used to react */
  count: number;
  /** Reaction count details object */
  countDetails: ReactionCountDetails;
  emoji: Partial<Emoji>;
  /** HEX colors used for super reaction */
  burstColors: string[];
}

export interface ReactionCountDetails {
  /** Count of super reactions */
  burst: number;
  /** Count of normal reactions */
  normal: number;
}

export interface GuildOnboarding extends Transformed<'guildOnboarding'> {
  /** ID of the guild this onboarding is part of */
  guildId: bigint;
  /** Prompts shown during onboarding and in customize community */
  prompts: GuildOnboardingPrompt[];
  /** Channel IDs that members get opted into automatically */
  defaultChannelIds: bigint[];
  /** Whether onboarding is enabled in the guild */
  enabled: boolean;
  /** Current mode of onboarding */
  mode: DiscordGuildOnboardingMode;
}

export interface GuildOnboardingPrompt extends Transformed<'guildOnboardingPrompt'> {
  /** ID of the prompt */
  id: bigint;
  /** Type of prompt */
  type: DiscordGuildOnboardingPromptType;
  /** Options available within the prompt */
  options: GuildOnboardingPromptOption[];
  /** Title of the prompt */
  title: string;
  /** Indicates whether users are limited to selecting one option for the prompt */
  singleSelect: boolean;
  /** Indicates whether the prompt is required before a user completes the onboarding flow */
  required: boolean;
  /** Indicates whether the prompt is present in the onboarding flow. If `false`, the prompt will only appear in the Channels & Roles tab */
  inOnboarding: boolean;
}

export interface GuildOnboardingPromptOption extends Transformed<'guildOnboardingPromptOption'> {
  /** ID of the prompt option */
  id: bigint;
  /** IDs for channels a member is added to when the option is selected */
  channelIds: bigint[];
  /** IDs for roles assigned to a member when the option is selected */
  roleIds: bigint[];
  /** Emoji of the option */
  emoji: Emoji;
  /** Title of the option */
  title: string;
  /** Description of the option */
  description?: string;
}

export interface Poll extends Transformed<'poll'> {
  /** The question of the poll. Only `text` is supported. */
  question: PollMedia;
  /**
   * Each of the answers available in the poll.
   *
   * @remarks
   * Maximum 10 answers per poll.
   */
  answers: PollAnswer[];
  /**
   * The time when the poll ends.
   *
   * @remarks
   * `expiry` is marked as nullable to support non-expiring polls in the future, but all polls have an expiry currently.
   */
  expiry: number | null;
  /** Whether a user can select multiple answers */
  allowMultiselect: boolean;
  /** The layout type of the poll */
  layoutType: DiscordPollLayoutType;
  /**
   * The results of the poll
   *
   * @remarks
   * This value will not be sent by discord under specific conditions where they don't fetch them on their backend. When this value is missing it should be interpreted as "Unknown results" and not as "No results".
   * The results may not be totally accurate while the poll has not ended. When it ends discord will re-calculate all the results and set is_finalized to true.
   */
  results?: PollResult;
}

export interface PollMedia extends Transformed<'pollMedia'> {
  /**
   * The text of the field
   *
   * @remarks
   * `text` should always be non-null for both questions and answers, but this is subject to changes.
   * The maximum length of `text` is 300 for the question, and 55 for any answer.
   */
  text?: string;
  /**
   * The emoji of the field
   *
   * @remarks
   * When creating a poll answer with an emoji, one only needs to send either the `id` (custom emoji) or `name` (default emoji) as the only field.
   */
  emoji?: Partial<Emoji>;
}

export interface PollAnswer extends Transformed<'pollAnswer'> {
  /**
   * The id of the answer
   *
   * @remarks
   * This id labels each answer. It starts at 1 and goes up sequentially. Discord recommend against depending on this sequence as it is an implementation detail.
   */
  answerId: number;
  /** The data of the answer */
  pollMedia: PollMedia;
}

export interface PollResult extends Transformed<'pollResult'> {
  /** Whether the votes have been precisely counted */
  isFinalized: boolean;
  /** The counts for each answer */
  answerCounts: PollAnswerCount[];
}

export interface PollAnswerCount extends Transformed<'pollAnswerCount'> {
  /** The {@link PollAnswer.answerId | answerId} */
  id: number;
  /** The number of votes for this answer */
  count: number;
  /** Whether the current user voted for this answer */
  meVoted: boolean;
}

export interface PresenceUpdate extends Transformed<'presence'> {
  desktop?: string;
  mobile?: string;
  web?: string;
  vr?: string;
  user: User;
  guildId: bigint;
  status: PresenceStatus;
  activities: Activity[];
}

export interface Role extends Transformed<'role'> {
  /** Role id */
  id: bigint;
  /** The guild id where this role is located. */
  guildId: bigint;
  /** The compressed version of the boolean values on this role. */
  toggles?: RoleToggles;
  /** If this role is showed separately in the user listing */
  hoist: boolean;
  /** Permission bit set */
  permissions: Permissions;
  /** Whether this role is managed by an integration */
  managed: boolean;
  /** Whether this role is mentionable */
  mentionable: boolean;
  /**
   * Role tags
   *
   * @private
   * Use role.tags. This is for internal use only, and prone to breaking changes.
   */
  internalTags?: InternalRoleTags;
  icon?: bigint;
  /** Role name */
  name: string;
  /**
   * Integer representation of hexadecimal color code
   * @deprecated the {@link colors} field is recommended for use instead of this field
   */
  color: number;
  /** The role's color */
  colors: RoleColors;
  /** Position of this role */
  position: number;
  /** role unicode emoji */
  unicodeEmoji?: string;
  /** Role flags combined as a bitfield */
  flags: RoleFlags;
  /** The tags this role has */
  tags?: RoleTags;
  premiumSubscriber: boolean;
  /** Whether this role is available for purchase. */
  availableForPurchase: boolean;
  /** Whether this is a guild's linked role. */
  guildConnections: boolean;
}

/**
 * @private
 * This is for internal purposes only, and subject to breaking changes
 */
export interface InternalRoleTags {
  /** The id of the bot this role belongs to */
  botId?: bigint;
  /** The id of the integration this role belongs to */
  integrationId?: bigint;
  /** Id of this role's subscription sku and listing. */
  subscriptionListingId?: bigint;
}

export interface RoleTags {
  /** The id of the bot this role belongs to */
  botId?: bigint;
  /** The id of the integration this role belongs to */
  integrationId?: bigint;
  /** Id of this role's subscription sku and listing. */
  subscriptionListingId?: bigint;
  /** Whether this role is available for purchase. */
  availableForPurchase?: boolean;
  /** Whether this is a guild's linked role */
  guildConnections?: boolean;
  /** Whether this is the guild's premium subscriber role */
  premiumSubscriber?: boolean;
}

export interface RoleColors extends Transformed<'roleColors'> {
  /** The primary color for the role */
  primaryColor: number;
  /** The secondary color for the role, this will make the role a gradient between the other provided colors */
  secondaryColor?: number;
  /** The tertiary color for the role, this will turn the gradient into a holographic style */
  tertiaryColor?: number;
}

export interface ScheduledEvent extends Transformed<'scheduledEvent'> {
  /** the id of the scheduled event */
  id: bigint;
  /** the guild id which the scheduled event belongs to */
  guildId: bigint;
  /** the channel id in which the scheduled event will be hosted if specified */
  channelId?: bigint;
  /** the id of the user that created the scheduled event */
  creatorId?: bigint;
  /** the name of the scheduled event */
  name: string;
  /** the description of the scheduled event */
  description?: string;
  /** the time the scheduled event will start */
  scheduledStartTime: number;
  /** the time the scheduled event will end if it does end. */
  scheduledEndTime?: number;
  /** the privacy level of the scheduled event */
  privacyLevel: ScheduledEventPrivacyLevel;
  /** the status of the scheduled event */
  status: ScheduledEventStatus;
  /** the type of hosting entity associated with a scheduled event */
  entityType: ScheduledEventEntityType;
  /** any additional id of the hosting entity associated with event */
  entityId?: bigint;
  /** the location for the scheduled event */
  location?: string;
  /** the user that created the scheduled event */
  creator?: User;
  /** the number of users subscribed to the scheduled event */
  userCount?: number;
  /** the cover image hash of the scheduled event */
  image?: bigint;
  /** the definition for how often this event should recur */
  recurrenceRule?: ScheduledEventRecurrenceRule;
}

export interface ScheduledEventRecurrenceRule extends Transformed<'scheduledEventRecurrenceRule'> {
  /** Starting time of the recurrence interval */
  start: number;
  /** Ending time of the recurrence interval */
  end: number | null;
  /** How often the event occurs */
  frequency: DiscordScheduledEventRecurrenceRuleFrequency;
  /** The spacing between the events, defined by `frequency`. For example, `frequency` of `Weekly` and an `interval` of `2` would be "every-other week" */
  interval: number;
  /** Set of specific days within a week for the event to recur on */
  byWeekday: DiscordScheduledEventRecurrenceRuleWeekday[] | null;
  /** List of specific days within a specific week (1-5) to recur on */
  byNWeekday: DiscordScheduledEventRecurrenceRuleNWeekday[] | null;
  /** Set of specific months to recur on */
  byMonth: DiscordScheduledEventRecurrenceRuleMonth[] | null;
  /** Set of specific dates within a month to recur on */
  byMonthDay: number[] | null;
  /**
   * Set of days within a year to recur on
   *
   * @remarks
   * Between 1-364.
   */
  byYearDay: number[] | null;
  /** The total amount of times that the event is allowed to recur before stopping */
  count: number | null;
}

export interface Sku extends Transformed<'sku'> {
  /** ID of SKU */
  id: bigint;
  /** Type of SKU */
  type: DiscordSkuType;
  /** ID of the parent application */
  applicationId: bigint;
  /** Customer-facing name of your premium offering */
  name: string;
  /** System-generated URL slug based on the SKU's name */
  slug: string;
  /** SKU flags combined as a bitfield */
  flags: SkuFlags;
}

export interface StageInstance extends Transformed<'stageInstance'> {
  /**
   * The topic of the Stage instance
   *
   * @remarks
   * Between 1-120 characters.
   */
  topic: string;
  /** The id of this Stage instance */
  id: bigint;
  /** The guild id of the associated Stage channel */
  guildId: bigint;
  /** The id of the associated Stage channel */
  channelId: bigint;
  /** The id of the scheduled event for this Stage instance */
  guildScheduledEventId?: bigint;
}

export interface InviteStageInstance extends Transformed<'inviteStageInstance'> {
  /** The members speaking in the Stage */
  members: Partial<Member>[];
  /** The number of users in the Stage */
  participantCount: number;
  /** The number of users speaking in the Stage */
  speakerCount: number;
  /**
   * The topic of the Stage instance
   *
   * @remarks
   * Between 1-120 characters.
   */
  topic: string;
}

export interface Sticker extends Transformed<'sticker'> {
  /** [Id of the sticker](https://docs.discord.com/developers/reference#image-formatting) */
  id: bigint;
  /** Id of the pack the sticker is from */
  packId?: bigint;
  /** Name of the sticker */
  name: string;
  /** Description of the sticker */
  description: string;
  /** a unicode emoji representing the sticker's expression */
  tags: string;
  /** [type of sticker](https://docs.discord.com/developers/resources/sticker#sticker-object-sticker-types) */
  type: StickerTypes;
  /** [Type of sticker format](https://docs.discord.com/developers/resources/sticker#sticker-object-sticker-format-types) */
  formatType: StickerFormatTypes;
  /** Whether or not the sticker is available */
  available?: boolean;
  /** Id of the guild that owns this sticker */
  guildId?: bigint;
  /** The user that uploaded the sticker */
  user?: User;
  /** A sticker's sort order within a pack */
  sortValue?: number;
}

export interface StickerPack extends Transformed<'stickerPack'> {
  coverStickerId?: bigint;
  bannerAssetId?: bigint;
  id: bigint;
  name: string;
  description: string;
  stickers: Sticker[];
  skuId: bigint;
}

export interface Team extends Transformed<'team'> {
  icon?: bigint;
  id: bigint;
  name: string;
  ownerUserId: bigint;
  members: TeamMember[];
}

export interface TeamMember extends Transformed<'teamMember'> {
  membershipState: TeamMembershipStates;
  teamId: bigint;
  user: User;
  role: DiscordTeamMemberRole;
}

export interface Template extends Transformed<'template'> {
  description?: string | null;
  isDirty?: boolean;
  name: string;
  creatorId: bigint;
  createdAt: number;
  code: string;
  usageCount: number;
  creator: User;
  updatedAt: number;
  sourceGuildId: bigint;
  serializedSourceGuild: DiscordTemplateSerializedSourceGuild;
}

export interface ThreadMember extends Transformed<'threadMember'> {
  /** Any user-thread settings, currently only used for notifications */
  flags: number;
  /** The id of the thread */
  id?: bigint;
  /** The id of the user */
  userId?: bigint;
  /** The time the current user last joined the thread */
  joinTimestamp: number;
  /** The member object of the user */
  member?: Member;
}

export interface ThreadMemberGuildCreate extends Transformed<'threadMemberGuildCreate'> {
  joinTimestamp: number;
}

export interface User extends Transformed<'user'> {
  /** Compressed version of all the booleans on a user. */
  toggles?: UserToggles;
  /** The user's username, not unique across the platform */
  username: string;
  /** The user's display name, if it is set */
  globalName?: string;
  /** The user's display name based on `globalName` and `username` */
  displayName: string;
  /** Get the timestamp in milliseconds of user's creation date */
  createdTimestamp: number;
  /** The user's chosen language option */
  locale?: string;
  /** The flags on a user's account */
  flags?: ToggleBitfield;
  /** The type of Nitro subscription on a user's account */
  premiumType?: PremiumTypes;
  /** The public flags on a user's account */
  publicFlags?: ToggleBitfield;
  /** the user's banner color encoded as an integer representation of hexadecimal color code */
  accentColor?: number;
  /** The user's id */
  id: bigint;
  /** The user's discord-tag */
  discriminator: string;
  /** The user's avatar hash */
  avatar?: bigint;
  /** The user's email */
  email?: string;
  /** the user's banner, or null if unset */
  banner?: bigint;
  /** data for the user's avatar decoration */
  avatarDecorationData?: AvatarDecorationData;
  /** The user tag in the form of `username` or `username#discriminator` for legacy username system */
  tag: string;
  /** Whether the user belongs to an OAuth2 application */
  bot: boolean;
  /** Whether the user is an Official Discord System user (part of the urgent message system) */
  system: boolean;
  /** Whether the user has two factor enabled on their account */
  mfaEnabled: boolean;
  /** Whether the email on this account has been verified */
  verified: boolean;
  /** data for the user's collectibles */
  collectibles?: Collectibles;
  /** The user's primary guild */
  primaryGuild?: UserPrimaryGuild;
  /** Get user's default avatar in formatted url */
  defaultAvatarUrl: string;
  /**
   * Get user's avatar in formatted url
   * @param options - Image format options
   * @returns User's avatar in formatted url
   */
  avatarUrl: (options?: ImageOptions) => string | undefined;
  /**
   * Get user's display avatar in formatted url
   * @param options - Image format options
   * @returns User's display avatar in formatted url
   */
  displayAvatarUrl: (options?: ImageOptions) => string;
}

export interface Collectibles extends Transformed<'collectibles'> {
  /** object mapping of nameplate data */
  nameplate?: Nameplate;
}

export interface Nameplate extends Transformed<'nameplate'> {
  /** the nameplate's id */
  skuId: bigint;
  /** path to the nameplate asset */
  asset: string;
  /** the label of this nameplate. Currently unused */
  label: string;
  /** background color of the nameplate, one of: `crimson`, `berry`, `sky`, `teal`, `forest`, `bubble_gum`, `violet`, `cobalt`, `clover`, `lemon`, `white` */
  palette: string;
}

export interface UserPrimaryGuild extends Transformed<'userPrimaryGuild'> {
  /** The id of the primary guild */
  identityGuildId?: bigint;
  /**
   * Whether the user is displaying the primary guild's server tag.
   *
   * @remarks
   * This can be `undefined` if the system clears the identity, e.g. because the server no longer supports tags.
   * This will be `false` if the user manually removes their tag.
   */
  identityEnabled?: boolean;
  /**
   * The text of the user's server tag.
   *
   * @remarks
   * Maximum 4 characters.
   */
  tag?: string;
  /** The server tag badge hash */
  badge?: bigint;
}

export interface VoiceRegion extends Transformed<'voiceRegion'> {
  id: string;
  name: string;
  custom: boolean;
  optimal: boolean;
  deprecated: boolean;
}

export interface VoiceState extends Transformed<'voiceState'> {
  requestToSpeakTimestamp?: number;
  channelId?: bigint;
  guildId: bigint;
  toggles: VoiceStateToggles;
  sessionId: string;
  userId: bigint;
}

export interface Webhook extends Transformed<'webhook'> {
  /** The type of the webhook */
  type: WebhookTypes;
  /** The secure token of the webhook (returned for Incoming Webhooks) */
  token?: string;
  /** The url used for executing the webhook (returned by the webhooks OAuth2 flow) */
  url?: string;
  /** The id of the webhook */
  id: bigint;
  /** The guild id this webhook is for */
  guildId?: bigint;
  /** The channel id this webhook is for */
  channelId?: bigint;
  /** The user this webhook was created by (not returned when getting a webhook with its token) */
  user?: User;
  /** The default name of the webhook */
  name?: string;
  /** The default user avatar hash of the webhook */
  avatar?: bigint;
  /** The bot/OAuth2 application that created this webhook */
  applicationId?: bigint;
  /** The guild of the channel that this webhook is following (returned for Channel Follower Webhooks) */
  sourceGuild?: Pick<Guild, 'id' | 'name' | 'icon'>;
  /** The channel that this webhook is following (returned for Channel Follower Webhooks) */
  sourceChannel?: Partial<Channel>;
}

export interface WelcomeScreen extends Transformed<'welcomeScreen'> {
  description?: string;
  welcomeChannels: WelcomeScreenChannel[];
}

export interface WelcomeScreenChannel extends Transformed<'welcomeScreenChannel'> {
  channelId: bigint;
  description: string;
  emojiId?: bigint;
  emojiName?: string;
}

export interface GuildWidget extends Transformed<'guildWidget'> {
  id: bigint;
  name: string;
  members: Partial<User>[];
  channels: Partial<Channel>[];
  instantInvite?: string;
  presenceCount: number;
}

export interface GuildWidgetSettings extends Transformed<'guildWidgetSettings'> {
  channelId?: string;
  enabled: boolean;
}

export interface Subscription extends Transformed<'subscription'> {
  /** ID of the subscription */
  id: bigint;
  /** ID of the user who is subscribed */
  userId: bigint;
  /** List of SKUs subscribed to */
  skuIds: bigint[];
  /** List of entitlements granted for this subscription */
  entitlementIds: bigint[];
  /** List of SKUs that this user will be subscribed to at renewal */
  renewalSkuIds?: bigint[];
  /** Start of the current subscription period */
  currentPeriodStart: number;
  /** End of the current subscription period */
  currentPeriodEnd: number;
  /** Current status of the subscription */
  status: DiscordSubscriptionStatus;
  /** When the subscription was canceled */
  canceledAt: number;
  /** ISO3166-1 alpha-2 country code of the payment source used to purchase the subscription. Missing unless queried with a private OAuth scope. */
  country?: string;
}

/** https://docs.discord.com/developers/resources/soundboard#soundboard-sound-object-soundboard-sound-structure */
export interface SoundboardSound extends Transformed<'soundboardSound'> {
  /** The name of this sound */
  name: string;
  /** The id of this sound */
  soundId: bigint;
  /**
   * The volume of this sound
   *
   * @remarks
   * Between 0-1.
   */
  volume: number;
  /** The id of this sound's custom emoji */
  emojiId?: bigint;
  /** The unicode character of this sound's standard emoji */
  emojiName?: string;
  /** The id of the guild this sound is in */
  guildId?: bigint;
  /** Whether this sound can be used, may be false due to loss of Server Boosts */
  available: boolean;
  /** The user who created this sound */
  user?: User;
}

/** https://docs.discord.com/developers/resources/lobby#lobby-object-lobby-structure */
export interface Lobby extends Transformed<'lobby'> {
  /** The id of this channel */
  id: bigint;
  /** application that created the lobby */
  applicationId: bigint;
  /**
   * Dictionary of string key/value pairs.
   *
   * @remarks
   * Maximum total length 1000.
   */
  metadata?: Record<string, string>;
  /** members of the lobby */
  members: LobbyMember[];
  /** the guild channel linked to the lobby */
  linkedChannel?: Channel;
}

/** https://docs.discord.com/developers/resources/lobby#lobby-member-object-lobby-member-structure */
export interface LobbyMember extends Transformed<'lobbyMember'> {
  /** The id of the user */
  id: bigint;
  /**
   * Dictionary of string key/value pairs.
   *
   * @remarks
   * Maximum total length 1000.
   */
  metadata?: Record<string, string>;
  /** lobby member flags combined as as bitfield */
  flags?: ToggleBitfield;
  /**
   * An additional display name for the member, such as an in-game character name.
   *
   * @remarks
   * Between 1-80 characters.
   *
   * Can only be set via Add a Member to a Lobby or Bulk Update Lobby Members.
   */
  additionalName?: string;
}

/** https://docs.discord.com/developers/events/gateway-events#channel-info-channel-info-structure */
export interface ChannelInfo extends Transformed<'channelInfo'> {
  /** The guild id */
  guildId: bigint;
  /** Ephemeral data for channels in the guild */
  channels: ChannelInfoData[];
}

/** https://docs.discord.com/developers/events/gateway-events#channel-info-channel-info-channel-structure */
export interface ChannelInfoData extends Transformed<'channelInfoData'> {
  /** The channel id */
  id: bigint;
  /** The voice channel status */
  status?: string;
  /** Unix timestamp (in seconds) of when the voice session started */
  voiceStartTime?: number;
}

/** https://docs.discord.com/developers/resources/lobby#lobby-message-object */
export interface LobbyMessage extends Transformed<'lobbyMessage'> {
  /** id of the message */
  id: bigint;
  /** Message type */
  type: MessageTypes;
  /** Message content */
  content: string;
  /** id of the lobby this message was sent to */
  lobbyId: bigint;
  /** Included for compatibility with the messages interface; equal to lobby_id */
  channelId: bigint;
  /** The user who sent the message */
  author: User;
  /** Additional informations about the lobby member */
  lobbyMember?: LobbyMessageLobbyMember;
  /** Dispatch-only metadata sent with the message */
  metadata?: Record<string, string>;
  /** Moderation metadata set via Update Lobby Message Moderation Metadata */
  moderationMetadata?: Record<string, string>;
  /**
   * Message flags bitfield
   *
   * @see {@link MessageFlags}
   */
  flags: ToggleBitfield;
  /** The application that sent the message */
  applicationId: bigint;
}

export interface LobbyMessageLobbyMember extends Transformed<'lobbyMessageLobbyMember'> {
  /**
   * The author's lobby member additional display name, captured when the message was sent.
   *
   * Omitted if the author had no `additional_name` set.
   */
  additionalName?: string;
}

/** https://docs.discord.com/developers/resources/lobby#lobby-invite-object */
export interface LobbyInvite extends Transformed<'lobbyInvite'> {
  /** The invite code for the lobby's linked channel */
  code: string;
}
