import type {
  AllowedMentions,
  BigString,
  DiscordActivity,
  DiscordActivityAssets,
  DiscordActivityEmoji,
  DiscordActivityInstance,
  DiscordActivityLocation,
  DiscordAllowedMentions,
  DiscordApplication,
  DiscordApplicationCommand,
  DiscordApplicationCommandOption,
  DiscordApplicationCommandOptionChoice,
  DiscordApplicationCommandPermissions,
  DiscordAttachment,
  DiscordAuditLogEntry,
  DiscordAutoModerationAction,
  DiscordAutoModerationActionExecution,
  DiscordAutoModerationActionMetadata,
  DiscordAutoModerationRule,
  DiscordAutoModerationRuleTriggerMetadata,
  DiscordAvatarDecorationData,
  DiscordChannel,
  DiscordChannelInfo,
  DiscordChannelInfoData,
  DiscordChannelMention,
  DiscordCollapsibleItem,
  DiscordCollectibles,
  DiscordDefaultReactionEmoji,
  DiscordEmbed,
  DiscordEmbedAudio,
  DiscordEmbedAuthor,
  DiscordEmbedFooter,
  DiscordEmbedImage,
  DiscordEmbedVideo,
  DiscordEmoji,
  DiscordEntitlement,
  DiscordForumTag,
  DiscordGetGatewayBot,
  DiscordGuild,
  DiscordGuildApplicationCommandPermissions,
  DiscordGuildOnboarding,
  DiscordGuildOnboardingPrompt,
  DiscordGuildOnboardingPromptOption,
  DiscordGuildWidget,
  DiscordGuildWidgetSettings,
  DiscordIncidentsData,
  DiscordIntegrationAccount,
  DiscordIntegrationApplication,
  DiscordIntegrationCreateUpdate,
  DiscordInteraction,
  DiscordInteractionCallback,
  DiscordInteractionCallbackResponse,
  DiscordInteractionData,
  DiscordInteractionDataOption,
  DiscordInteractionDataResolved,
  DiscordInteractionResource,
  DiscordInviteMetadata,
  DiscordInviteStageInstance,
  DiscordLobby,
  DiscordLobbyInvite,
  DiscordLobbyMember,
  DiscordLobbyMessage,
  DiscordLobbyMessageLobbyMember,
  DiscordMediaGalleryItem,
  DiscordMember,
  DiscordMessage,
  DiscordMessageActivity,
  DiscordMessageCall,
  DiscordMessageComponent,
  DiscordMessageComponentFromModalInteractionResponse,
  DiscordMessageInteraction,
  DiscordMessageInteractionMetadata,
  DiscordMessagePin,
  DiscordMessageReference,
  DiscordMessageSnapshot,
  DiscordNameplate,
  DiscordOptionalAuditEntryInfo,
  DiscordOverflowMenuGroup,
  DiscordPoll,
  DiscordPollAnswer,
  DiscordPollAnswerCount,
  DiscordPollMedia,
  DiscordPollResult,
  DiscordPresenceUpdate,
  DiscordRole,
  DiscordRoleColors,
  DiscordScheduledEvent,
  DiscordScheduledEventRecurrenceRule,
  DiscordSessionStartLimit,
  DiscordSharedClientTheme,
  DiscordSku,
  DiscordSoundboardSound,
  DiscordStageInstance,
  DiscordSticker,
  DiscordStickerPack,
  DiscordSubscription,
  DiscordTeam,
  DiscordTeamMember,
  DiscordTemplate,
  DiscordThreadMember,
  DiscordThreadMemberGuildCreate,
  DiscordUnfurledMediaItem,
  DiscordUser,
  DiscordUserPrimaryGuild,
  DiscordVoiceRegion,
  DiscordVoiceState,
  DiscordWebhook,
  DiscordWelcomeScreen,
  DiscordWelcomeScreenChannel,
  RecursivePartial,
} from '@discordeno/types';
import { bigintToSnowflake, snowflakeToBigint } from '@discordeno/utils';
import type { Bot } from './bot.js';
import {
  createDesiredPropertiesObject,
  type DesiredPropertiesBehavior,
  type SetupDesiredProps,
  type TransformersDesiredProperties,
} from './desiredProperties.js';
import {
  transformActivity,
  transformActivityAssets,
  transformActivityEmoji,
  transformActivityInstance,
  transformActivityLocation,
} from './transformers/activity.js';
import { transformApplication } from './transformers/application.js';
import { transformApplicationCommand } from './transformers/applicationCommand.js';
import { transformApplicationCommandOption } from './transformers/applicationCommandOption.js';
import { transformApplicationCommandOptionChoice } from './transformers/applicationCommandOptionChoice.js';
import { transformApplicationCommandPermissions, transformGuildApplicationCommandPermissions } from './transformers/applicationCommandPermission.js';
import { transformAttachment } from './transformers/attachment.js';
import { transformAuditLogEntry, transformOptionalAuditEntryInfo } from './transformers/auditLogEntry.js';
import {
  transformAutoModerationAction,
  transformAutoModerationActionExecution,
  transformAutoModerationActionMetadata,
} from './transformers/automodActionExecution.js';
import { transformAutoModerationRule, transformAutoModerationRuleTriggerMetadata } from './transformers/automodRule.js';
import { transformAvatarDecorationData } from './transformers/avatarDecorationData.js';
import {
  transformChannel,
  transformChannelInfo,
  transformChannelInfoData,
  transformChannelMention,
  transformForumTag,
} from './transformers/channel.js';
import {
  type ComponentTransformerExtra,
  transformCollapsibleItem,
  transformComponent,
  transformMediaGalleryItem,
  transformOverflowMenuGroup,
  transformUnfurledMediaItem,
} from './transformers/component.js';
import {
  transformEmbed,
  transformEmbedAudio,
  transformEmbedAuthor,
  transformEmbedFooter,
  transformEmbedImage,
  transformEmbedVideo,
} from './transformers/embed.js';
import { transformDefaultReactionEmoji, transformEmoji } from './transformers/emoji.js';
import { transformEntitlement } from './transformers/entitlement.js';
import { transformGatewayBot, transformSessionStartLimit } from './transformers/gatewayBot.js';
import { transformGuild } from './transformers/guild.js';
import { transformIncidentsData } from './transformers/incidentsData.js';
import { transformIntegration, transformIntegrationAccount, transformIntegrationApplication } from './transformers/integration.js';
import {
  transformInteraction,
  transformInteractionCallback,
  transformInteractionCallbackResponse,
  transformInteractionData,
  transformInteractionDataOption,
  transformInteractionDataResolved,
  transformInteractionResource,
} from './transformers/interaction.js';
import { transformInvite } from './transformers/invite.js';
import {
  transformLobby,
  transformLobbyInvite,
  transformLobbyMember,
  transformLobbyMessage,
  transformLobbyMessageLobbyMember,
} from './transformers/lobby.js';
import { transformMember } from './transformers/member.js';
import {
  transformMessage,
  transformMessageActivity,
  transformMessageCall,
  transformMessageInteraction,
  transformMessageInteractionMetadata,
  transformMessagePin,
  transformMessageReference,
  transformMessageSnapshot,
  transformSharedClientTheme,
} from './transformers/message.js';
import { transformGuildOnboarding, transformGuildOnboardingPrompt, transformGuildOnboardingPromptOption } from './transformers/onboarding.js';
import { transformPoll, transformPollAnswer, transformPollAnswerCount, transformPollMedia, transformPollResult } from './transformers/poll.js';
import { transformPresence } from './transformers/presence.js';
import { transformActivityAssetsToDiscordActivityAssets, transformActivityToDiscordActivity } from './transformers/reverse/activity.js';
import { transformAllowedMentionsToDiscordAllowedMentions } from './transformers/reverse/allowedMentions.js';
import { transformApplicationToDiscordApplication } from './transformers/reverse/application.js';
import { transformApplicationCommandToDiscordApplicationCommand } from './transformers/reverse/applicationCommand.js';
import { transformApplicationCommandOptionToDiscordApplicationCommandOption } from './transformers/reverse/applicationCommandOption.js';
import { transformApplicationCommandOptionChoiceToDiscordApplicationCommandOptionChoice } from './transformers/reverse/applicationCommandOptionChoice.js';
import { transformAttachmentToDiscordAttachment } from './transformers/reverse/attachment.js';
import {
  transformCollapsibleItemToDiscordCollapsibleItem,
  transformComponentToDiscordComponent,
  transformMediaGalleryItemToDiscordMediaGalleryItem,
  transformOverflowMenuGroupToDiscordOverflowMenuGroup,
  transformUnfurledMediaItemToDiscordUnfurledMediaItem,
} from './transformers/reverse/component.js';
import { transformEmbedToDiscordEmbed } from './transformers/reverse/embed.js';
import { transformMemberToDiscordMember, transformUserToDiscordUser } from './transformers/reverse/member.js';
import { transformTeamToDiscordTeam } from './transformers/reverse/team.js';
import { transformCollectiblesToDiscordCollectibles, transformNameplateToDiscordNameplate } from './transformers/reverse/user.js';
import { transformRole, transformRoleColors } from './transformers/role.js';
import { transformScheduledEvent, transformScheduledEventRecurrenceRule } from './transformers/scheduledEvent.js';
import { transformSku } from './transformers/sku.js';
import { transformSoundboardSound } from './transformers/soundboardSound.js';
import { transformStageInstance } from './transformers/stageInstance.js';
import { transformInviteStageInstance } from './transformers/stageInviteInstance.js';
import { transformSticker, transformStickerPack } from './transformers/sticker.js';
import { transformSubscription } from './transformers/subscription.js';
import { transformTeam, transformTeamMember } from './transformers/team.js';
import { transformTemplate } from './transformers/template.js';
import { type ThreadMemberTransformerExtra, transformThreadMember, transformThreadMemberGuildCreate } from './transformers/threadMember.js';
import type {
  Activity,
  ActivityAssets,
  ActivityEmoji,
  ActivityInstance,
  ActivityLocation,
  Application,
  ApplicationCommand,
  ApplicationCommandOption,
  ApplicationCommandOptionChoice,
  ApplicationCommandPermissions,
  Attachment,
  AuditLogEntry,
  AutoModerationAction,
  AutoModerationActionExecution,
  AutoModerationActionMetadata,
  AutoModerationRule,
  AutoModerationRuleTriggerMetadata,
  AvatarDecorationData,
  Channel,
  ChannelInfo,
  ChannelInfoData,
  ChannelMention,
  CollapsibleItem,
  Collectibles,
  Component,
  DefaultReactionEmoji,
  Embed,
  EmbedAudio,
  EmbedAuthor,
  EmbedFooter,
  EmbedImage,
  EmbedVideo,
  Emoji,
  Entitlement,
  ForumTag,
  GetGatewayBot,
  Guild,
  GuildApplicationCommandPermissions,
  GuildOnboarding,
  GuildOnboardingPrompt,
  GuildOnboardingPromptOption,
  GuildWidget,
  GuildWidgetSettings,
  IncidentsData,
  Integration,
  IntegrationAccount,
  IntegrationApplication,
  Interaction,
  InteractionCallback,
  InteractionCallbackResponse,
  InteractionData,
  InteractionDataOption,
  InteractionDataResolved,
  InteractionResource,
  Invite,
  InviteStageInstance,
  Lobby,
  LobbyInvite,
  LobbyMember,
  LobbyMessage,
  LobbyMessageLobbyMember,
  MediaGalleryItem,
  Member,
  Message,
  MessageActivity,
  MessageCall,
  MessageInteraction,
  MessageInteractionMetadata,
  MessagePin,
  MessageReference,
  MessageSnapshot,
  Nameplate,
  OptionalAuditEntryInfo,
  OverflowMenuGroup,
  Poll,
  PollAnswer,
  PollAnswerCount,
  PollMedia,
  PollResult,
  PresenceUpdate,
  Role,
  RoleColors,
  ScheduledEvent,
  ScheduledEventRecurrenceRule,
  SessionStartLimit,
  SharedClientTheme,
  Sku,
  SoundboardSound,
  StageInstance,
  Sticker,
  StickerPack,
  Subscription,
  Team,
  TeamMember,
  Template,
  ThreadMember,
  ThreadMemberGuildCreate,
  UnfurledMediaItem,
  User,
  UserPrimaryGuild,
  VoiceRegion,
  VoiceState,
  Webhook,
  WelcomeScreen,
  WelcomeScreenChannel,
} from './transformers/types.js';
import { transformCollectibles, transformNameplate, transformUser, transformUserPrimaryGuild } from './transformers/user.js';
import { transformVoiceRegion } from './transformers/voiceRegion.js';
import { transformVoiceState } from './transformers/voiceState.js';
import { transformWebhook } from './transformers/webhook.js';
import { transformWelcomeScreen, transformWelcomeScreenChannel } from './transformers/welcomeScreen.js';
import { transformGuildWidget } from './transformers/widget.js';
import { transformGuildWidgetSettings } from './transformers/widgetSettings.js';

export type TransformerInformations = {
  activity: TransformerInformation<DiscordActivity, Activity>;
  activityAssets: TransformerInformation<DiscordActivityAssets, ActivityAssets>;
  activityEmoji: TransformerInformation<DiscordActivityEmoji, ActivityEmoji>;
  activityInstance: TransformerInformation<DiscordActivityInstance, ActivityInstance>;
  activityLocation: TransformerInformation<DiscordActivityLocation, ActivityLocation>;
  application: TransformerInformation<DiscordApplication, Application, { shardId?: number }>;
  applicationCommand: TransformerInformation<DiscordApplicationCommand, ApplicationCommand>;
  applicationCommandOption: TransformerInformation<DiscordApplicationCommandOption, ApplicationCommandOption>;
  applicationCommandOptionChoice: TransformerInformation<DiscordApplicationCommandOptionChoice, ApplicationCommandOptionChoice>;
  applicationCommandPermissions: TransformerInformation<DiscordApplicationCommandPermissions, ApplicationCommandPermissions>;
  attachment: TransformerInformation<DiscordAttachment, Attachment>;
  auditLogEntry: TransformerInformation<DiscordAuditLogEntry, AuditLogEntry>;
  autoModerationAction: TransformerInformation<DiscordAutoModerationAction, AutoModerationAction>;
  autoModerationActionExecution: TransformerInformation<DiscordAutoModerationActionExecution, AutoModerationActionExecution>;
  autoModerationActionMetadata: TransformerInformation<DiscordAutoModerationActionMetadata, AutoModerationActionMetadata>;
  autoModerationRule: TransformerInformation<DiscordAutoModerationRule, AutoModerationRule>;
  autoModerationRuleTriggerMetadata: TransformerInformation<DiscordAutoModerationRuleTriggerMetadata, AutoModerationRuleTriggerMetadata>;
  avatarDecorationData: TransformerInformation<DiscordAvatarDecorationData, AvatarDecorationData>;
  channel: TransformerInformation<DiscordChannel, Channel, { guildId?: BigString }>;
  channelInfo: TransformerInformation<DiscordChannelInfo, ChannelInfo>;
  channelInfoData: TransformerInformation<DiscordChannelInfoData, ChannelInfoData>;
  channelMention: TransformerInformation<DiscordChannelMention, ChannelMention>;
  collapsibleItem: TransformerInformation<DiscordCollapsibleItem, CollapsibleItem, ComponentTransformerExtra>;
  collectibles: TransformerInformation<DiscordCollectibles, Collectibles>;
  component: TransformerInformation<
    DiscordMessageComponent | DiscordMessageComponentFromModalInteractionResponse,
    Component,
    ComponentTransformerExtra
  >;
  defaultReactionEmoji: TransformerInformation<DiscordDefaultReactionEmoji, DefaultReactionEmoji>;
  embed: TransformerInformation<DiscordEmbed, Embed>;
  embedAudio: TransformerInformation<DiscordEmbedAudio, EmbedAudio>;
  embedAuthor: TransformerInformation<DiscordEmbedAuthor, EmbedAuthor>;
  embedFooter: TransformerInformation<DiscordEmbedFooter, EmbedFooter>;
  embedImage: TransformerInformation<DiscordEmbedImage, EmbedImage>;
  embedVideo: TransformerInformation<DiscordEmbedVideo, EmbedVideo>;
  emoji: TransformerInformation<DiscordEmoji, Emoji>;
  entitlement: TransformerInformation<DiscordEntitlement, Entitlement>;
  forumTag: TransformerInformation<DiscordForumTag, ForumTag>;
  gatewayBot: TransformerInformation<DiscordGetGatewayBot, GetGatewayBot>;
  guild: TransformerInformation<DiscordGuild, Guild, { shardId?: number }>;
  guildApplicationCommandPermissions: TransformerInformation<DiscordGuildApplicationCommandPermissions, GuildApplicationCommandPermissions>;
  guildOnboarding: TransformerInformation<DiscordGuildOnboarding, GuildOnboarding>;
  guildOnboardingPrompt: TransformerInformation<DiscordGuildOnboardingPrompt, GuildOnboardingPrompt>;
  guildOnboardingPromptOption: TransformerInformation<DiscordGuildOnboardingPromptOption, GuildOnboardingPromptOption>;
  guildWidget: TransformerInformation<DiscordGuildWidget, GuildWidget>;
  guildWidgetSettings: TransformerInformation<DiscordGuildWidgetSettings, GuildWidgetSettings>;
  incidentsData: TransformerInformation<DiscordIncidentsData, IncidentsData>;
  integration: TransformerInformation<DiscordIntegrationCreateUpdate, Integration>;
  integrationAccount: TransformerInformation<DiscordIntegrationAccount, IntegrationAccount>;
  integrationApplication: TransformerInformation<DiscordIntegrationApplication, IntegrationApplication>;
  interaction: TransformerInformation<DiscordInteraction, Interaction, { shardId?: number }>;
  interactionCallback: TransformerInformation<DiscordInteractionCallback, InteractionCallback>;
  interactionCallbackResponse: TransformerInformation<DiscordInteractionCallbackResponse, InteractionCallbackResponse, { shardId?: number }>;
  interactionData: TransformerInformation<DiscordInteractionData, InteractionData, { shardId?: number; guildId?: BigString }>;
  interactionDataOption: TransformerInformation<DiscordInteractionDataOption, InteractionDataOption>;
  interactionDataResolved: TransformerInformation<DiscordInteractionDataResolved, InteractionDataResolved, { shardId?: number; guildId?: BigString }>;
  interactionResource: TransformerInformation<DiscordInteractionResource, InteractionResource, { shardId?: number }>;
  invite: TransformerInformation<DiscordInviteMetadata, Invite, { shardId?: number }>;
  inviteStageInstance: TransformerInformation<DiscordInviteStageInstance, InviteStageInstance, { guildId?: BigString }>;
  lobby: TransformerInformation<DiscordLobby, Lobby>;
  lobbyInvite: TransformerInformation<DiscordLobbyInvite, LobbyInvite>;
  lobbyMember: TransformerInformation<DiscordLobbyMember, LobbyMember>;
  lobbyMessage: TransformerInformation<DiscordLobbyMessage, LobbyMessage>;
  lobbyMessageLobbyMember: TransformerInformation<DiscordLobbyMessageLobbyMember, LobbyMessageLobbyMember>;
  mediaGalleryItem: TransformerInformation<DiscordMediaGalleryItem, MediaGalleryItem>;
  member: TransformerInformation<DiscordMember, Member, { guildId?: BigString; userId?: BigString }>;
  message: TransformerInformation<DiscordMessage, Message, { shardId?: number }>;
  messageActivity: TransformerInformation<DiscordMessageActivity, MessageActivity>;
  messageCall: TransformerInformation<DiscordMessageCall, MessageCall>;
  messageInteraction: TransformerInformation<DiscordMessageInteraction, MessageInteraction, { guildId?: BigString; userId?: BigString }>;
  messageInteractionMetadata: TransformerInformation<DiscordMessageInteractionMetadata, MessageInteractionMetadata>;
  messagePin: TransformerInformation<DiscordMessagePin, MessagePin, { shardId?: number }>;
  messageReference: TransformerInformation<DiscordMessageReference, MessageReference>;
  messageSnapshot: TransformerInformation<DiscordMessageSnapshot, MessageSnapshot, { shardId?: number }>;
  nameplate: TransformerInformation<DiscordNameplate, Nameplate>;
  optionalAuditEntryInfo: TransformerInformation<DiscordOptionalAuditEntryInfo, OptionalAuditEntryInfo>;
  overflowMenuGroup: TransformerInformation<DiscordOverflowMenuGroup, OverflowMenuGroup, ComponentTransformerExtra>;
  poll: TransformerInformation<DiscordPoll, Poll>;
  pollAnswer: TransformerInformation<DiscordPollAnswer, PollAnswer>;
  pollResult: TransformerInformation<DiscordPollResult, PollResult>;
  pollAnswerCount: TransformerInformation<DiscordPollAnswerCount, PollAnswerCount>;
  pollMedia: TransformerInformation<DiscordPollMedia, PollMedia>;
  presence: TransformerInformation<DiscordPresenceUpdate, PresenceUpdate>;
  role: TransformerInformation<DiscordRole, Role, { guildId?: BigString }>;
  roleColors: TransformerInformation<DiscordRoleColors, RoleColors>;
  scheduledEvent: TransformerInformation<DiscordScheduledEvent, ScheduledEvent>;
  scheduledEventRecurrenceRule: TransformerInformation<DiscordScheduledEventRecurrenceRule, ScheduledEventRecurrenceRule>;
  sessionStartLimit: TransformerInformation<DiscordSessionStartLimit, SessionStartLimit>;
  sharedClientTheme: TransformerInformation<DiscordSharedClientTheme, SharedClientTheme>;
  sku: TransformerInformation<DiscordSku, Sku>;
  soundboardSound: TransformerInformation<DiscordSoundboardSound, SoundboardSound>;
  stageInstance: TransformerInformation<DiscordStageInstance, StageInstance>;
  sticker: TransformerInformation<DiscordSticker, Sticker>;
  stickerPack: TransformerInformation<DiscordStickerPack, StickerPack>;
  subscription: TransformerInformation<DiscordSubscription, Subscription>;
  team: TransformerInformation<DiscordTeam, Team>;
  teamMember: TransformerInformation<DiscordTeamMember, TeamMember>;
  template: TransformerInformation<DiscordTemplate, Template>;
  threadMember: TransformerInformation<DiscordThreadMember, ThreadMember, ThreadMemberTransformerExtra>;
  threadMemberGuildCreate: TransformerInformation<DiscordThreadMemberGuildCreate, ThreadMemberGuildCreate>;
  unfurledMediaItem: TransformerInformation<DiscordUnfurledMediaItem, UnfurledMediaItem>;
  user: TransformerInformation<DiscordUser, User>;
  userPrimaryGuild: TransformerInformation<DiscordUserPrimaryGuild, UserPrimaryGuild>;
  voiceRegion: TransformerInformation<DiscordVoiceRegion, VoiceRegion>;
  voiceState: TransformerInformation<DiscordVoiceState, VoiceState, { guildId?: BigString }>;
  webhook: TransformerInformation<DiscordWebhook, Webhook>;
  welcomeScreen: TransformerInformation<DiscordWelcomeScreen, WelcomeScreen>;
  welcomeScreenChannel: TransformerInformation<DiscordWelcomeScreenChannel, WelcomeScreenChannel>;
};

export type Transformers<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> = TransformerFunctions<
  TProps,
  TBehavior
> & {
  customizers: TransformerCustomizers<TProps, TBehavior>;
  desiredProperties: TProps;
  reverse: {
    activity: (bot: Bot<TProps, TBehavior>, payload: Activity) => DiscordActivity;
    activityAssets: (bot: Bot<TProps, TBehavior>, payload: ActivityAssets) => DiscordActivityAssets;
    allowedMentions: (bot: Bot<TProps, TBehavior>, payload: AllowedMentions) => DiscordAllowedMentions;
    application: (bot: Bot<TProps, TBehavior>, payload: Application) => DiscordApplication;
    applicationCommand: (bot: Bot<TProps, TBehavior>, payload: ApplicationCommand) => DiscordApplicationCommand;
    applicationCommandOption: (bot: Bot<TProps, TBehavior>, payload: ApplicationCommandOption) => DiscordApplicationCommandOption;
    applicationCommandOptionChoice: (bot: Bot<TProps, TBehavior>, payload: ApplicationCommandOptionChoice) => DiscordApplicationCommandOptionChoice;
    attachment: (bot: Bot<TProps, TBehavior>, payload: SetupDesiredProps<Attachment, TProps, TBehavior>) => DiscordAttachment;
    collapsibleItem: (bot: Bot<TProps, TBehavior>, payload: CollapsibleItem) => DiscordCollapsibleItem;
    collectibles: (bot: Bot<TProps, TBehavior>, payload: SetupDesiredProps<Collectibles, TProps, TBehavior>) => DiscordCollectibles;
    component: (bot: Bot<TProps, TBehavior>, payload: Component) => DiscordMessageComponent | DiscordMessageComponentFromModalInteractionResponse;
    embed: (bot: Bot<TProps, TBehavior>, payload: Embed) => DiscordEmbed;
    mediaGalleryItem: (bot: Bot<TProps, TBehavior>, payload: MediaGalleryItem) => DiscordMediaGalleryItem;
    member: (bot: Bot<TProps, TBehavior>, payload: SetupDesiredProps<Member, TProps, TBehavior>) => DiscordMember;
    nameplate: (bot: Bot<TProps, TBehavior>, payload: SetupDesiredProps<Nameplate, TProps, TBehavior>) => DiscordNameplate;
    overflowMenuGroup: (bot: Bot<TProps, TBehavior>, payload: OverflowMenuGroup) => DiscordOverflowMenuGroup;
    snowflake: (snowflake: BigString) => string;
    team: (bot: Bot<TProps, TBehavior>, payload: Team) => DiscordTeam;
    unfurledMediaItem: (bot: Bot<TProps, TBehavior>, payload: UnfurledMediaItem) => DiscordUnfurledMediaItem;
    user: (bot: Bot<TProps, TBehavior>, payload: SetupDesiredProps<User, TProps, TBehavior>) => DiscordUser;
  };
  snowflake: (snowflake: BigString) => bigint;
};

const defaultCustomizer = (_bot: unknown, _payload: unknown, structure: unknown) => structure;

export function createTransformers<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior>(
  options: RecursivePartial<Transformers<TProps, TBehavior>>,
): Transformers<TProps, TBehavior> {
  const _options = options as RecursivePartial<Transformers<TransformersDesiredProperties, DesiredPropertiesBehavior.RemoveKey>>;

  const transformers = {
    activity: _options.activity ?? transformActivity,
    activityAssets: _options.activityAssets ?? transformActivityAssets,
    activityEmoji: _options.activityEmoji ?? transformActivityEmoji,
    activityInstance: _options.activityInstance ?? transformActivityInstance,
    activityLocation: _options.activityLocation ?? transformActivityLocation,
    application: _options.application ?? transformApplication,
    applicationCommand: _options.applicationCommand ?? transformApplicationCommand,
    applicationCommandOption: _options.applicationCommandOption ?? transformApplicationCommandOption,
    applicationCommandOptionChoice: _options.applicationCommandOptionChoice ?? transformApplicationCommandOptionChoice,
    applicationCommandPermissions: _options.applicationCommandPermissions ?? transformApplicationCommandPermissions,
    attachment: _options.attachment ?? transformAttachment,
    auditLogEntry: _options.auditLogEntry ?? transformAuditLogEntry,
    autoModerationAction: _options.autoModerationAction ?? transformAutoModerationAction,
    autoModerationActionExecution: _options.autoModerationActionExecution ?? transformAutoModerationActionExecution,
    autoModerationActionMetadata: _options.autoModerationActionMetadata ?? transformAutoModerationActionMetadata,
    autoModerationRule: _options.autoModerationRule ?? transformAutoModerationRule,
    autoModerationRuleTriggerMetadata: _options.autoModerationRuleTriggerMetadata ?? transformAutoModerationRuleTriggerMetadata,
    avatarDecorationData: _options.avatarDecorationData ?? transformAvatarDecorationData,
    channel: _options.channel ?? transformChannel,
    channelInfo: _options.channelInfo ?? transformChannelInfo,
    channelInfoData: _options.channelInfoData ?? transformChannelInfoData,
    channelMention: _options.channelMention ?? transformChannelMention,
    collapsibleItem: _options.collapsibleItem ?? transformCollapsibleItem,
    collectibles: _options.collectibles ?? transformCollectibles,
    component: _options.component ?? transformComponent,
    defaultReactionEmoji: _options.defaultReactionEmoji ?? transformDefaultReactionEmoji,
    embed: _options.embed ?? transformEmbed,
    embedAudio: _options.embedAudio ?? transformEmbedAudio,
    embedAuthor: _options.embedAuthor ?? transformEmbedAuthor,
    embedFooter: _options.embedFooter ?? transformEmbedFooter,
    embedImage: _options.embedImage ?? transformEmbedImage,
    embedVideo: _options.embedVideo ?? transformEmbedVideo,
    emoji: _options.emoji ?? transformEmoji,
    entitlement: _options.entitlement ?? transformEntitlement,
    forumTag: _options.forumTag ?? transformForumTag,
    gatewayBot: _options.gatewayBot ?? transformGatewayBot,
    guild: _options.guild ?? transformGuild,
    guildApplicationCommandPermissions: _options.guildApplicationCommandPermissions ?? transformGuildApplicationCommandPermissions,
    guildOnboarding: _options.guildOnboarding ?? transformGuildOnboarding,
    guildOnboardingPrompt: _options.guildOnboardingPrompt ?? transformGuildOnboardingPrompt,
    guildOnboardingPromptOption: _options.guildOnboardingPromptOption ?? transformGuildOnboardingPromptOption,
    guildWidget: _options.guildWidget ?? transformGuildWidget,
    guildWidgetSettings: _options.guildWidgetSettings ?? transformGuildWidgetSettings,
    incidentsData: _options.incidentsData ?? transformIncidentsData,
    integration: _options.integration ?? transformIntegration,
    integrationAccount: _options.integrationAccount ?? transformIntegrationAccount,
    integrationApplication: _options.integrationApplication ?? transformIntegrationApplication,
    interaction: _options.interaction ?? transformInteraction,
    interactionCallback: _options.interactionCallback ?? transformInteractionCallback,
    interactionCallbackResponse: _options.interactionCallbackResponse ?? transformInteractionCallbackResponse,
    interactionData: _options.interactionData ?? transformInteractionData,
    interactionDataOption: _options.interactionDataOption ?? transformInteractionDataOption,
    interactionDataResolved: _options.interactionDataResolved ?? transformInteractionDataResolved,
    interactionResource: _options.interactionResource ?? transformInteractionResource,
    invite: _options.invite ?? transformInvite,
    inviteStageInstance: _options.inviteStageInstance ?? transformInviteStageInstance,
    lobby: _options.lobby ?? transformLobby,
    lobbyInvite: _options.lobbyInvite ?? transformLobbyInvite,
    lobbyMember: _options.lobbyMember ?? transformLobbyMember,
    lobbyMessage: _options.lobbyMessage ?? transformLobbyMessage,
    lobbyMessageLobbyMember: _options.lobbyMessageLobbyMember ?? transformLobbyMessageLobbyMember,
    mediaGalleryItem: _options.mediaGalleryItem ?? transformMediaGalleryItem,
    member: _options.member ?? transformMember,
    message: _options.message ?? transformMessage,
    messageActivity: _options.messageActivity ?? transformMessageActivity,
    messageCall: _options.messageCall ?? transformMessageCall,
    messageInteraction: _options.messageInteraction ?? transformMessageInteraction,
    messageInteractionMetadata: _options.messageInteractionMetadata ?? transformMessageInteractionMetadata,
    messagePin: _options.messagePin ?? transformMessagePin,
    messageReference: _options.messageReference ?? transformMessageReference,
    messageSnapshot: _options.messageSnapshot ?? transformMessageSnapshot,
    nameplate: _options.nameplate ?? transformNameplate,
    optionalAuditEntryInfo: _options.optionalAuditEntryInfo ?? transformOptionalAuditEntryInfo,
    overflowMenuGroup: _options.overflowMenuGroup ?? transformOverflowMenuGroup,
    poll: _options.poll ?? transformPoll,
    pollAnswer: _options.pollAnswer ?? transformPollAnswer,
    pollAnswerCount: _options.pollAnswerCount ?? transformPollAnswerCount,
    pollMedia: _options.pollMedia ?? transformPollMedia,
    pollResult: _options.pollResult ?? transformPollResult,
    presence: _options.presence ?? transformPresence,
    role: _options.role ?? transformRole,
    roleColors: _options.roleColors ?? transformRoleColors,
    scheduledEvent: _options.scheduledEvent ?? transformScheduledEvent,
    scheduledEventRecurrenceRule: _options.scheduledEventRecurrenceRule ?? transformScheduledEventRecurrenceRule,
    sessionStartLimit: _options.sessionStartLimit ?? transformSessionStartLimit,
    sharedClientTheme: _options.sharedClientTheme ?? transformSharedClientTheme,
    sku: _options.sku ?? transformSku,
    soundboardSound: _options.soundboardSound ?? transformSoundboardSound,
    stageInstance: _options.stageInstance ?? transformStageInstance,
    sticker: _options.sticker ?? transformSticker,
    stickerPack: _options.stickerPack ?? transformStickerPack,
    subscription: _options.subscription ?? transformSubscription,
    team: _options.team ?? transformTeam,
    teamMember: _options.teamMember ?? transformTeamMember,
    template: _options.template ?? transformTemplate,
    threadMember: _options.threadMember ?? transformThreadMember,
    threadMemberGuildCreate: _options.threadMemberGuildCreate ?? transformThreadMemberGuildCreate,
    unfurledMediaItem: _options.unfurledMediaItem ?? transformUnfurledMediaItem,
    user: _options.user ?? transformUser,
    userPrimaryGuild: _options.userPrimaryGuild ?? transformUserPrimaryGuild,
    voiceRegion: _options.voiceRegion ?? transformVoiceRegion,
    voiceState: _options.voiceState ?? transformVoiceState,
    webhook: _options.webhook ?? transformWebhook,
    welcomeScreen: _options.welcomeScreen ?? transformWelcomeScreen,
    welcomeScreenChannel: _options.welcomeScreenChannel ?? transformWelcomeScreenChannel,
  } satisfies TransformerFunctions<TransformersDesiredProperties, DesiredPropertiesBehavior.RemoveKey>;

  const customizers = Object.fromEntries(
    Object.keys(transformers).map((key) => [key, _options.customizers?.[key as keyof TransformerInformations] ?? defaultCustomizer]),
  ) as TransformerCustomizers<TransformersDesiredProperties, DesiredPropertiesBehavior.RemoveKey>;

  return {
    customizers,
    desiredProperties: createDesiredPropertiesObject(_options.desiredProperties ?? {}),
    reverse: {
      activity: _options.reverse?.activity ?? transformActivityToDiscordActivity,
      activityAssets: _options.reverse?.activityAssets ?? transformActivityAssetsToDiscordActivityAssets,
      allowedMentions: _options.reverse?.allowedMentions ?? transformAllowedMentionsToDiscordAllowedMentions,
      application: _options.reverse?.application ?? transformApplicationToDiscordApplication,
      applicationCommand: _options.reverse?.applicationCommand ?? transformApplicationCommandToDiscordApplicationCommand,
      applicationCommandOption: _options.reverse?.applicationCommandOption ?? transformApplicationCommandOptionToDiscordApplicationCommandOption,
      applicationCommandOptionChoice:
        _options.reverse?.applicationCommandOptionChoice ?? transformApplicationCommandOptionChoiceToDiscordApplicationCommandOptionChoice,
      attachment: _options.reverse?.attachment ?? transformAttachmentToDiscordAttachment,
      collapsibleItem: _options.reverse?.collapsibleItem ?? transformCollapsibleItemToDiscordCollapsibleItem,
      collectibles: _options.reverse?.collectibles ?? transformCollectiblesToDiscordCollectibles,
      component: _options.reverse?.component ?? transformComponentToDiscordComponent,
      embed: _options.reverse?.embed ?? transformEmbedToDiscordEmbed,
      mediaGalleryItem: _options.reverse?.mediaGalleryItem ?? transformMediaGalleryItemToDiscordMediaGalleryItem,
      member: _options.reverse?.member ?? transformMemberToDiscordMember,
      nameplate: _options.reverse?.nameplate ?? transformNameplateToDiscordNameplate,
      overflowMenuGroup: _options.reverse?.overflowMenuGroup ?? transformOverflowMenuGroupToDiscordOverflowMenuGroup,
      snowflake: _options.reverse?.snowflake ?? bigintToSnowflake,
      team: _options.reverse?.team ?? transformTeamToDiscordTeam,
      unfurledMediaItem: _options.reverse?.unfurledMediaItem ?? transformUnfurledMediaItemToDiscordUnfurledMediaItem,
      user: _options.reverse?.user ?? transformUserToDiscordUser,
    },
    snowflake: _options.snowflake ?? snowflakeToBigint,
    ...transformers,
  } satisfies Transformers<TransformersDesiredProperties, DesiredPropertiesBehavior.RemoveKey> as unknown as Transformers<TProps, TBehavior>;
}

/**
 * Information about a transformer including its payload and transformed types.
 *
 * @typeParam TPayload - The type of the payload received from Discord.
 * @typeParam TTransformed - The type of the transformed object returned by the transformer.
 * @typeParam TExtra - Additional extra information that might be needed for transformation.
 */
export type TransformerInformation<TPayload, TTransformed, TExtra = {}> = {
  payload: TPayload;
  transformed: TTransformed;
  extra: TExtra;
};

/**
 * A function that transforms a payload from Discord into a desired format.
 *
 * @typeParam TProps - The desired properties for the transformer.
 * @typeParam TBehavior - The behavior for handling desired properties.
 * @typeParam TPayload - The type of the payload received from Discord.
 * @typeParam TTransformed - The type of the transformed object returned by the transformer.
 * @typeParam TExtra - Additional extra information that might be needed for transformation.
 */
export type TransformerFunction<
  TProps extends TransformersDesiredProperties,
  TBehavior extends DesiredPropertiesBehavior,
  TPayload,
  TTransformed,
  TExtra = {},
> =
  // We use the method syntax for functions (...Params): ReturnType instead of the arrow syntax because it allows us to have overloads in the type
  {
    (bot: Bot<TProps, TBehavior>, payload: TPayload, extra?: TExtra & { partial?: false }): SetupDesiredProps<TTransformed, TProps, TBehavior>;
    (
      bot: Bot<TProps, TBehavior>,
      payload: Partial<TPayload>,
      extra: TExtra & { partial: true },
    ): Partial<SetupDesiredProps<TTransformed, TProps, TBehavior>>;
  };

/**
 * A collection of transformer functions for various Discord entities.
 *
 * @typeParam TProps - The desired properties for the transformers.
 * @typeParam TBehavior - The behavior for handling desired properties.
 */
export type TransformerFunctions<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> = {
  [K in keyof TransformerInformations]: TransformerFunction<
    TProps,
    TBehavior,
    TransformerInformations[K]['payload'],
    TransformerInformations[K]['transformed'],
    TransformerInformations[K]['extra']
  >;
};

/**
 * A function that customizes the transformed object after the initial transformation.
 *
 * @typeParam TProps - The desired properties for the transformer.
 * @typeParam TBehavior - The behavior for handling desired properties.
 * @typeParam TPayload - The type of the payload received from Discord.
 * @typeParam TTransformed - The type of the transformed object returned by the transformer.
 * @typeParam TExtra - Additional extra information that might be needed for customization.
 */
export type TransformerCustomizerFunction<
  TProps extends TransformersDesiredProperties,
  TBehavior extends DesiredPropertiesBehavior,
  TPayload,
  TTransformed,
  TExtra = {},
> =
  // We use the method syntax for functions (...Params): ReturnType instead of the arrow syntax because it allows us to have overloads in the type
  {
    (
      bot: Bot<TProps, TBehavior>,
      payload: TPayload,
      transformed: SetupDesiredProps<TTransformed, TProps, TBehavior>,
      extra: TExtra & { partial: false },
    ): any;
    (
      bot: Bot<TProps, TBehavior>,
      payload: Partial<TPayload>,
      transformed: Partial<SetupDesiredProps<TTransformed, TProps, TBehavior>>,
      extra: TExtra & { partial: true },
    ): any;
  };

/**
 * A collection of transformer customizer functions for various Discord entities.
 *
 * @typeParam TProps - The desired properties for the transformers.
 * @typeParam TBehavior - The behavior for handling desired properties.
 */
export type TransformerCustomizers<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> = {
  [K in keyof TransformerInformations]: TransformerCustomizerFunction<
    TProps,
    TBehavior,
    TransformerInformations[K]['payload'],
    TransformerInformations[K]['transformed'],
    BigStringsToBigints<TransformerInformations[K]['extra']>
  >;
};

/**
 * Converting BigString properties in T to bigint, leaving other properties unchanged.
 *
 * @typeParam T - The object type to transform.
 */
export type BigStringsToBigints<T> = {
  [K in keyof T]: BigString extends T[K] ? bigint : T[K];
};

/**
 * Calls a transformer customizer function with the provided parameters.
 *
 * @typeParam TInfo - The key of the transformer information to use.
 * @param customizer - The key of the transformer information to use.
 * @param bot - The bot instance.
 * @param payload - The original payload from Discord.
 * @param transformed - The transformed object.
 * @param extra - Additional extra information for the customizer.
 * @returns The result of the customizer function.
 *
 * @remarks
 * This function is used because it is hard to deal with the customizer overloads directly in the transformers.
 *
 * Since the overloads are present only with partial transformers, this function requires the partial extra, for non-partial transformers the normal function call can be used.
 */
export function callCustomizer<TInfo extends keyof TransformerInformations>(
  customizer: TInfo,
  bot: Bot,
  payload: TransformerInformations[TInfo]['payload'] | Partial<TransformerInformations[TInfo]['payload']>,
  transformed:
    | SetupDesiredProps<TransformerInformations[TInfo]['transformed'], TransformersDesiredProperties, DesiredPropertiesBehavior>
    | Partial<SetupDesiredProps<TransformerInformations[TInfo]['transformed'], TransformersDesiredProperties, DesiredPropertiesBehavior>>,
  extra: TransformerInformations[TInfo]['extra'] & { partial: boolean },
): any {
  // The type of the customizer is not generalizable, so we use unknown, callCustomizer has the correct type and we cast it here
  const customizerFn = bot.transformers.customizers[customizer] as (bot: Bot, payload: unknown, transformed: unknown, extra: unknown) => any;

  return customizerFn(bot, payload, transformed, extra);
}
