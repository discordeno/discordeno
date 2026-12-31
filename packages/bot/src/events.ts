import type { DiscordGatewayPayload, DiscordRateLimited, DiscordReady, DiscordVoiceChannelEffectAnimationType, TargetTypes } from '@discordeno/types';
import type { Collection } from '@discordeno/utils';
import type { SetupDesiredProps, TransformersDesiredProperties } from './desiredProperties.js';
import type {
  Application,
  AuditLogEntry,
  AutoModerationActionExecution,
  AutoModerationRule,
  Channel,
  ChannelInfo,
  Emoji,
  Entitlement,
  Guild,
  GuildApplicationCommandPermissions,
  Integration,
  Interaction,
  Member,
  Message,
  PresenceUpdate,
  Role,
  ScheduledEvent,
  SoundboardSound,
  Sticker,
  Subscription,
  ThreadMember,
  User,
  VoiceState,
} from './transformers/types.js';

export type EventHandlers<TProps extends TransformersDesiredProperties> = {
  applicationCommandPermissionsUpdate: (command: SetupDesiredProps<GuildApplicationCommandPermissions, TProps>) => unknown;
  guildAuditLogEntryCreate: (log: SetupDesiredProps<AuditLogEntry, TProps>, guildId: bigint) => unknown;
  automodRuleCreate: (rule: SetupDesiredProps<AutoModerationRule, TProps>) => unknown;
  automodRuleUpdate: (rule: SetupDesiredProps<AutoModerationRule, TProps>) => unknown;
  automodRuleDelete: (rule: SetupDesiredProps<AutoModerationRule, TProps>) => unknown;
  automodActionExecution: (payload: SetupDesiredProps<AutoModerationActionExecution, TProps>) => unknown;
  threadCreate: (thread: SetupDesiredProps<Channel, TProps>) => unknown;
  threadDelete: (thread: SetupDesiredProps<Channel, TProps>) => unknown;
  threadListSync: (payload: {
    guildId: bigint;
    channelIds?: bigint[];
    threads: SetupDesiredProps<Channel, TProps>[];
    members: SetupDesiredProps<ThreadMember, TProps>[];
  }) => unknown;
  threadMemberUpdate: (payload: { id: bigint; guildId: bigint; joinedTimestamp: number; flags: number }) => unknown;
  threadMembersUpdate: (payload: {
    id: bigint;
    guildId: bigint;
    addedMembers?: SetupDesiredProps<ThreadMember, TProps>[];
    removedMemberIds?: bigint[];
  }) => unknown;
  threadUpdate: (thread: SetupDesiredProps<Channel, TProps>) => unknown;
  scheduledEventCreate: (event: SetupDesiredProps<ScheduledEvent, TProps>) => unknown;
  scheduledEventUpdate: (event: SetupDesiredProps<ScheduledEvent, TProps>) => unknown;
  scheduledEventDelete: (event: SetupDesiredProps<ScheduledEvent, TProps>) => unknown;
  scheduledEventUserAdd: (payload: { guildScheduledEventId: bigint; guildId: bigint; userId: bigint }) => unknown;
  scheduledEventUserRemove: (payload: { guildScheduledEventId: bigint; guildId: bigint; userId: bigint }) => unknown;
  ready: (
    payload: {
      shardId: number;
      v: number;
      user: SetupDesiredProps<User, TProps>;
      guilds: bigint[];
      sessionId: string;
      shard?: number[];
      applicationId: bigint;
    },
    rawPayload: DiscordReady,
  ) => unknown;
  resumed: (shardId: number) => unknown;
  rateLimited: (data: DiscordRateLimited, shardId: number) => unknown;
  interactionCreate: (interaction: SetupDesiredProps<Interaction, TProps>) => unknown;
  integrationCreate: (integration: SetupDesiredProps<Integration, TProps>) => unknown;
  integrationDelete: (payload: { id: bigint; guildId: bigint; applicationId?: bigint }) => unknown;
  integrationUpdate: (integration: SetupDesiredProps<Integration, TProps>) => unknown;
  inviteCreate: (invite: {
    channelId: bigint;
    code: string;
    createdAt: number;
    guildId?: bigint;
    inviter?: SetupDesiredProps<User, TProps>;
    maxAge: number;
    maxUses: number;
    targetType?: TargetTypes;
    targetUser?: SetupDesiredProps<User, TProps>;
    targetApplication?: Partial<SetupDesiredProps<Application, TProps>>;
    temporary: boolean;
    uses: number;
    expiresAt?: number;
    roleIds?: bigint[];
  }) => unknown;
  inviteDelete: (payload: { channelId: bigint; guildId?: bigint; code: string }) => unknown;
  guildMemberAdd: (member: SetupDesiredProps<Member, TProps>, user: SetupDesiredProps<User, TProps>) => unknown;
  guildMemberRemove: (user: SetupDesiredProps<User, TProps>, guildId: bigint) => unknown;
  guildMemberUpdate: (member: Partial<SetupDesiredProps<Member, TProps>>, user: SetupDesiredProps<User, TProps>) => unknown;
  guildStickersUpdate: (payload: { guildId: bigint; stickers: SetupDesiredProps<Sticker, TProps>[] }) => unknown;
  messageCreate: (message: SetupDesiredProps<Message, TProps>) => unknown;
  messageDelete: (payload: { id: bigint; channelId: bigint; guildId?: bigint }, message?: SetupDesiredProps<Message, TProps>) => unknown;
  messageDeleteBulk: (payload: { ids: bigint[]; channelId: bigint; guildId?: bigint }) => unknown;
  messageUpdate: (message: SetupDesiredProps<Message, TProps>) => unknown;
  channelInfo: (channel: SetupDesiredProps<ChannelInfo, TProps>) => unknown;
  reactionAdd: (payload: {
    userId: bigint;
    channelId: bigint;
    messageId: bigint;
    guildId?: bigint;
    member?: SetupDesiredProps<Member, TProps>;
    user?: SetupDesiredProps<User, TProps>;
    emoji: Partial<SetupDesiredProps<Emoji, TProps>>;
    messageAuthorId?: bigint;
    burst: boolean;
    burstColors?: string[];
  }) => unknown;
  reactionRemove: (payload: {
    userId: bigint;
    channelId: bigint;
    messageId: bigint;
    guildId?: bigint;
    emoji: Partial<SetupDesiredProps<Emoji, TProps>>;
    burst: boolean;
  }) => unknown;
  reactionRemoveEmoji: (payload: {
    channelId: bigint;
    messageId: bigint;
    guildId?: bigint;
    emoji: Partial<SetupDesiredProps<Emoji, TProps>>;
  }) => unknown;
  reactionRemoveAll: (payload: { channelId: bigint; messageId: bigint; guildId?: bigint }) => unknown;
  presenceUpdate: (presence: SetupDesiredProps<PresenceUpdate, TProps>) => unknown;
  voiceChannelEffectSend: (payload: {
    channelId: bigint;
    guildId: bigint;
    userId: bigint;
    emoji?: SetupDesiredProps<Emoji, TProps>;
    animationType?: DiscordVoiceChannelEffectAnimationType;
    animationId?: number;
    soundId?: bigint | number;
    soundVolume?: number;
  }) => unknown;
  voiceChannelStatusUpdate: (payload: { id: bigint; guildId: bigint; status?: string }) => unknown;
  voiceChannelStartTimeUpdate: (payload: { id: bigint; guildId: bigint; voiceStartTime?: number }) => unknown;
  voiceServerUpdate: (payload: { token: string; endpoint?: string; guildId: bigint }) => unknown;
  voiceStateUpdate: (voiceState: SetupDesiredProps<VoiceState, TProps>) => unknown;
  channelCreate: (channel: SetupDesiredProps<Channel, TProps>) => unknown;
  dispatchRequirements: (data: DiscordGatewayPayload, shardId: number) => unknown;
  channelDelete: (channel: SetupDesiredProps<Channel, TProps>) => unknown;
  channelPinsUpdate: (data: { guildId?: bigint; channelId: bigint; lastPinTimestamp?: number }) => unknown;
  channelUpdate: (channel: SetupDesiredProps<Channel, TProps>) => unknown;
  stageInstanceCreate: (data: { id: bigint; guildId: bigint; channelId: bigint; topic: string }) => unknown;
  stageInstanceDelete: (data: { id: bigint; guildId: bigint; channelId: bigint; topic: string }) => unknown;
  stageInstanceUpdate: (data: { id: bigint; guildId: bigint; channelId: bigint; topic: string }) => unknown;
  guildEmojisUpdate: (payload: { guildId: bigint; emojis: Collection<bigint, SetupDesiredProps<Emoji, TProps>> }) => unknown;
  guildBanAdd: (user: SetupDesiredProps<User, TProps>, guildId: bigint) => unknown;
  guildBanRemove: (user: SetupDesiredProps<User, TProps>, guildId: bigint) => unknown;
  guildCreate: (guild: SetupDesiredProps<Guild, TProps>) => unknown;
  guildDelete: (data: { id: bigint; unavailable: boolean }, shardId: number) => unknown;
  guildUpdate: (guild: SetupDesiredProps<Guild, TProps>) => unknown;
  raw: (data: DiscordGatewayPayload, shardId: number) => unknown;
  roleCreate: (role: SetupDesiredProps<Role, TProps>) => unknown;
  roleDelete: (payload: { guildId: bigint; roleId: bigint }) => unknown;
  roleUpdate: (role: SetupDesiredProps<Role, TProps>) => unknown;
  webhooksUpdate: (payload: { channelId: bigint; guildId: bigint }) => unknown;
  botUpdate: (user: SetupDesiredProps<User, TProps>) => unknown;
  typingStart: (payload: {
    guildId: bigint | undefined;
    channelId: bigint;
    userId: bigint;
    timestamp: number;
    member: SetupDesiredProps<Member, TProps> | undefined;
  }) => unknown;
  entitlementCreate: (entitlement: SetupDesiredProps<Entitlement, TProps>) => unknown;
  entitlementUpdate: (entitlement: SetupDesiredProps<Entitlement, TProps>) => unknown;
  entitlementDelete: (entitlement: SetupDesiredProps<Entitlement, TProps>) => unknown;
  subscriptionCreate: (subscription: SetupDesiredProps<Subscription, TProps>) => unknown;
  subscriptionUpdate: (subscription: SetupDesiredProps<Subscription, TProps>) => unknown;
  subscriptionDelete: (subscription: SetupDesiredProps<Subscription, TProps>) => unknown;
  messagePollVoteAdd: (payload: { userId: bigint; channelId: bigint; messageId: bigint; guildId?: bigint; answerId: number }) => unknown;
  messagePollVoteRemove: (payload: { userId: bigint; channelId: bigint; messageId: bigint; guildId?: bigint; answerId: number }) => unknown;
  soundboardSoundCreate: (payload: SetupDesiredProps<SoundboardSound, TProps>) => unknown;
  soundboardSoundUpdate: (payload: SetupDesiredProps<SoundboardSound, TProps>) => unknown;
  soundboardSoundDelete: (payload: { soundId: bigint; guildId: bigint }) => unknown;
  soundboardSoundsUpdate: (payload: { soundboardSounds: SetupDesiredProps<SoundboardSound, TProps>[]; guildId: bigint }) => unknown;
  soundboardSounds: (payload: { soundboardSounds: SetupDesiredProps<SoundboardSound, TProps>[]; guildId: bigint }) => unknown;
};
