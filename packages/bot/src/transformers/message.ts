import {
  type BigString,
  DiscordApplicationIntegrationType,
  type DiscordMessage,
  type DiscordMessageActivity,
  type DiscordMessageCall,
  type DiscordMessageInteraction,
  type DiscordMessageInteractionMetadata,
  type DiscordMessagePin,
  type DiscordMessageReference,
  type DiscordMessageSnapshot,
  type DiscordSharedClientTheme,
  MessageFlags,
} from '@discordeno/types';
import { snowflakeToTimestamp } from '@discordeno/utils';
import type { Bot } from '../bot.js';
import type { DesiredPropertiesBehavior, SetupDesiredProps, TransformersDesiredProperties } from '../desiredProperties.js';
import { callCustomizer } from '../transformers.js';
import { ToggleBitfield } from './toggles/ToggleBitfield.js';
import type {
  Message,
  MessageActivity,
  MessageCall,
  MessageInteraction,
  MessageInteractionMetadata,
  MessagePin,
  MessageReference,
  MessageSnapshot,
  SharedClientTheme,
} from './types.js';

const EMPTY_STRING = '';

export const baseMessage: Message = {
  // This allows typescript to still check for type errors on functions below
  ...(undefined as unknown as Message),

  get crossposted() {
    return this.flags?.contains(MessageFlags.Crossposted) ?? false;
  },
  set crossposted(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.Crossposted);
    else this.flags.remove(MessageFlags.Crossposted);
  },
  get ephemeral() {
    return this.flags?.contains(MessageFlags.Ephemeral) ?? false;
  },
  set ephemeral(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.Ephemeral);
    else this.flags.remove(MessageFlags.Ephemeral);
  },
  get failedToMentionSomeRolesInThread() {
    return this.flags?.contains(MessageFlags.FailedToMentionSomeRolesInThread) ?? false;
  },
  set failedToMentionSomeRolesInThread(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.FailedToMentionSomeRolesInThread);
    else this.flags.remove(MessageFlags.FailedToMentionSomeRolesInThread);
  },
  get hasThread() {
    return this.flags?.contains(MessageFlags.HasThread) ?? false;
  },
  set hasThread(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.HasThread);
    else this.flags.remove(MessageFlags.HasThread);
  },
  get isCrosspost() {
    return this.flags?.contains(MessageFlags.IsCrosspost) ?? false;
  },
  set isCrosspost(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.IsCrosspost);
    else this.flags.remove(MessageFlags.IsCrosspost);
  },
  get loading() {
    return this.flags?.contains(MessageFlags.Loading) ?? false;
  },
  set loading(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.Loading);
    else this.flags.remove(MessageFlags.Loading);
  },
  get mentionedUserIds() {
    return this.mentions?.map((user) => user.id) ?? [];
  },
  get mentionEveryone() {
    return this.bitfield?.contains(2) ?? false;
  },
  set mentionEveryone(value: boolean) {
    if (!this.bitfield) return;
    if (value) this.bitfield.add(2);
    else this.bitfield.remove(2);
  },
  get pinned() {
    return this.bitfield?.contains(4) ?? false;
  },
  set pinned(value: boolean) {
    if (!this.bitfield) return;
    if (value) this.bitfield.add(4);
    else this.bitfield.remove(4);
  },
  get sourceMessageDeleted() {
    return this.flags?.contains(MessageFlags.SourceMessageDeleted) ?? false;
  },
  set sourceMessageDeleted(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.SourceMessageDeleted);
    else this.flags.remove(MessageFlags.SourceMessageDeleted);
  },
  get suppressEmbeds() {
    return this.flags?.contains(MessageFlags.SuppressEmbeds) ?? false;
  },
  set suppressEmbeds(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.SuppressEmbeds);
    else this.flags.remove(MessageFlags.SuppressEmbeds);
  },
  get suppressNotifications() {
    return this.flags?.contains(MessageFlags.SuppressNotifications) ?? false;
  },
  set suppressNotifications(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.SuppressNotifications);
    else this.flags.remove(MessageFlags.SuppressNotifications);
  },
  get timestamp() {
    return this.id ? snowflakeToTimestamp(this.id) : 0;
  },
  get tts() {
    return this.bitfield?.contains(1) ?? false;
  },
  set tts(value: boolean) {
    if (!this.bitfield) return;
    if (value) this.bitfield.add(1);
    else this.bitfield.remove(1);
  },
  get urgent() {
    return this.flags?.contains(MessageFlags.Urgent) ?? false;
  },
  set urgent(value: boolean) {
    if (!this.flags) return;
    if (value) this.flags.add(MessageFlags.Urgent);
    else this.flags.remove(MessageFlags.Urgent);
  },
};

export function transformMessage(bot: Bot, payload: Partial<DiscordMessage>, extra?: { shardId?: number; partial?: boolean }) {
  const guildId = payload.guild_id ? bot.transformers.snowflake(payload.guild_id) : undefined;
  const userId = payload.author?.id ? bot.transformers.snowflake(payload.author.id) : undefined;

  const message: SetupDesiredProps<Message, TransformersDesiredProperties, DesiredPropertiesBehavior> = Object.create(baseMessage);
  message.bitfield = new ToggleBitfield();
  message.flags = new ToggleBitfield(payload.flags);

  const props = bot.transformers.desiredProperties.message;

  if (props.author && payload.author) message.author = bot.transformers.user(bot, payload.author);
  if (props.application && payload.application)
    message.application = bot.transformers.application(bot, payload.application, { shardId: extra?.shardId, partial: true });
  if (props.applicationId && payload.application_id) message.applicationId = bot.transformers.snowflake(payload.application_id);
  if (props.attachments && payload.attachments?.length)
    message.attachments = payload.attachments.map((attachment) => bot.transformers.attachment(bot, attachment));
  if (props.channelId && payload.channel_id) message.channelId = bot.transformers.snowflake(payload.channel_id);
  if (props.components && payload.components?.length) message.components = payload.components.map((comp) => bot.transformers.component(bot, comp));
  if (props.content) message.content = payload.content ?? EMPTY_STRING;
  if (props.editedTimestamp && payload.edited_timestamp) message.editedTimestamp = Date.parse(payload.edited_timestamp);
  if (props.embeds && payload.embeds?.length) message.embeds = payload.embeds.map((embed) => bot.transformers.embed(bot, embed));
  if (props.guildId && guildId) message.guildId = guildId;
  if (props.id && payload.id) message.id = bot.transformers.snowflake(payload.id);
  if (props.interactionMetadata && payload.interaction_metadata)
    message.interactionMetadata = bot.transformers.messageInteractionMetadata(bot, payload.interaction_metadata);
  if (props.interaction && payload.interaction)
    message.interaction = bot.transformers.messageInteraction(bot, payload.interaction, { guildId, userId: payload.interaction.user.id });
  if (props.member && guildId && userId && payload.member)
    message.member = bot.transformers.member(bot, payload.member, { guildId, userId, partial: true });
  if (payload.mention_everyone) message.mentionEveryone = true;
  if (props.mentionChannels && payload.mention_channels?.length)
    message.mentionChannels = payload.mention_channels.map((channel) => bot.transformers.channelMention(bot, channel));
  if (props.mentionedRoleIds && payload.mention_roles?.length)
    message.mentionedRoleIds = payload.mention_roles.map((id) => bot.transformers.snowflake(id));
  if (props.mentions && payload.mentions?.length) message.mentions = payload.mentions.map((user) => bot.transformers.user(bot, user));
  if (props.channelType && payload.channel_type) message.channelType = payload.channel_type;
  if (props.messageReference && payload.message_reference)
    message.messageReference = bot.transformers.messageReference(bot, payload.message_reference);
  if (props.referencedMessage && payload.referenced_message)
    message.referencedMessage = bot.transformers.message(bot, payload.referenced_message, { shardId: extra?.shardId });
  if (props.messageSnapshots && payload.message_snapshots)
    message.messageSnapshots = payload.message_snapshots.map((snap) => bot.transformers.messageSnapshot(bot, snap, { shardId: extra?.shardId }));
  if (props.nonce && payload.nonce) message.nonce = payload.nonce;
  if (payload.pinned) message.pinned = true;
  if (props.reactions && payload.reactions?.length) {
    message.reactions = payload.reactions.map((reaction) => ({
      me: reaction.me,
      meBurst: reaction.me_burst,
      count: reaction.count,
      countDetails: {
        burst: reaction.count_details.burst,
        normal: reaction.count_details.normal,
      },
      emoji: bot.transformers.emoji(bot, reaction.emoji, { partial: true }),
      burstColors: reaction.burst_colors,
    }));
  }
  if (props.stickerItems && payload.sticker_items?.length)
    message.stickerItems = payload.sticker_items.map((item) => ({
      id: bot.transformers.snowflake(item.id),
      name: item.name,
      formatType: item.format_type,
    }));
  if (payload.tts) message.tts = true;
  if (props.thread && payload.thread) message.thread = bot.transformers.channel(bot, payload.thread, { guildId });
  if (props.type && payload.type !== undefined) message.type = payload.type;
  if (props.webhookId && payload.webhook_id) message.webhookId = bot.transformers.snowflake(payload.webhook_id);
  if (props.poll && payload.poll) message.poll = bot.transformers.poll(bot, payload.poll);
  if (props.call && payload.call) message.call = bot.transformers.messageCall(bot, payload.call);
  if (props.sharedClientTheme && payload.shared_client_theme)
    message.sharedClientTheme = bot.transformers.sharedClientTheme(bot, payload.shared_client_theme);
  if (props.activity && payload.activity) message.activity = bot.transformers.messageActivity(bot, payload.activity);
  if (props.resolved && payload.resolved)
    message.resolved = bot.transformers.interactionDataResolved(bot, payload.resolved, { shardId: extra?.shardId, guildId });
  if (props.actor && payload.actor) message.actor = bot.transformers.user(bot, payload.actor);

  return callCustomizer('message', bot, payload, message, {
    shardId: extra?.shardId,
    partial: extra?.partial ?? false,
  });
}

export function transformMessageInteraction(
  bot: Bot,
  payload: Partial<DiscordMessageInteraction>,
  extra?: { partial?: boolean; guildId?: BigString; userId?: BigString },
) {
  const props = bot.transformers.desiredProperties.messageInteraction;
  const interaction = {} as SetupDesiredProps<MessageInteraction, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.id && payload.id) interaction.id = bot.transformers.snowflake(payload.id);
  if (props.member && payload.member)
    interaction.member = bot.transformers.member(bot, payload.member, { guildId: extra?.guildId, userId: extra?.userId, partial: true });
  if (props.name && payload.name) interaction.name = payload.name;
  if (props.type && payload.type) interaction.type = payload.type;
  if (props.user && payload.user) interaction.user = bot.transformers.user(bot, payload.user);

  return callCustomizer('messageInteraction', bot, payload, interaction, {
    guildId: extra?.guildId ? bot.transformers.snowflake(extra.guildId) : undefined,
    userId: extra?.userId ? bot.transformers.snowflake(extra.userId) : undefined,
    partial: extra?.partial ?? false,
  });
}

export function transformMessageReference(bot: Bot, payload: Partial<DiscordMessageReference>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.messageReference;
  const reference = {} as SetupDesiredProps<MessageReference, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.channelId && payload.channel_id) reference.channelId = bot.transformers.snowflake(payload.channel_id);
  if (props.guildId && payload.guild_id) reference.guildId = bot.transformers.snowflake(payload.guild_id);
  if (props.messageId && payload.message_id) reference.messageId = bot.transformers.snowflake(payload.message_id);
  if (props.failIfNotExists && payload.fail_if_not_exists !== undefined) reference.failIfNotExists = payload.fail_if_not_exists;
  if (props.type && payload.type !== undefined) reference.type = payload.type;

  return callCustomizer('messageReference', bot, payload, reference, {
    partial: extra?.partial ?? false,
  });
}

export function transformMessagePin(bot: Bot, payload: Partial<DiscordMessagePin>, extra?: { shardId?: number; partial?: boolean }) {
  const props = bot.transformers.desiredProperties.messagePin;
  const messagePin = {} as SetupDesiredProps<MessagePin, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.pinnedAt && payload.pinned_at) messagePin.pinnedAt = Date.parse(payload.pinned_at);
  if (props.message && payload.message) messagePin.message = bot.transformers.message(bot, payload.message, { shardId: extra?.shardId });

  return callCustomizer('messagePin', bot, payload, messagePin, {
    shardId: extra?.shardId,
    partial: extra?.partial ?? false,
  });
}

export function transformMessageSnapshot(bot: Bot, payload: Partial<DiscordMessageSnapshot>, extra?: { shardId?: number; partial?: boolean }) {
  const props = bot.transformers.desiredProperties.messageSnapshot;
  const messageSnapshot = {} as SetupDesiredProps<MessageSnapshot, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.message && payload.message)
    messageSnapshot.message = bot.transformers.message(bot, payload.message, { shardId: extra?.shardId, partial: true }) as Message;

  return callCustomizer('messageSnapshot', bot, payload, messageSnapshot, {
    shardId: extra?.shardId,
    partial: extra?.partial ?? false,
  });
}

export function transformMessageInteractionMetadata(bot: Bot, payload: Partial<DiscordMessageInteractionMetadata>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.messageInteractionMetadata;
  const metadata = {} as SetupDesiredProps<MessageInteractionMetadata, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.id && payload.id !== undefined) metadata.id = bot.transformers.snowflake(payload.id);
  if (props.authorizingIntegrationOwners && payload.authorizing_integration_owners) {
    metadata.authorizingIntegrationOwners = {};
    if (payload.authorizing_integration_owners['0'])
      metadata.authorizingIntegrationOwners[DiscordApplicationIntegrationType.GuildInstall] = bot.transformers.snowflake(
        payload.authorizing_integration_owners['0'],
      );
    if (payload.authorizing_integration_owners['1'])
      metadata.authorizingIntegrationOwners[DiscordApplicationIntegrationType.UserInstall] = bot.transformers.snowflake(
        payload.authorizing_integration_owners['1'],
      );
  }
  if (props.originalResponseMessageId && payload.original_response_message_id)
    metadata.originalResponseMessageId = bot.transformers.snowflake(payload.original_response_message_id);
  if (props.type && payload.type !== undefined) metadata.type = payload.type;
  if (props.user && payload.user) metadata.user = bot.transformers.user(bot, payload.user);
  // Application command metadata
  if ('target_user' in payload) {
    if (props.targetUser && payload.target_user) metadata.targetUser = bot.transformers.user(bot, payload.target_user);
    if (props.targetMessageId && payload.target_message_id) metadata.targetMessageId = bot.transformers.snowflake(payload.target_message_id);
  }
  // Message component metadata
  if ('interacted_message_id' in payload) {
    if (props.interactedMessageId && payload.interacted_message_id)
      metadata.interactedMessageId = bot.transformers.snowflake(payload.interacted_message_id);
  }
  // Modal submit metadata
  if ('triggering_interaction_metadata' in payload) {
    if (props.triggeringInteractionMetadata && payload.triggering_interaction_metadata)
      metadata.triggeringInteractionMetadata = bot.transformers.messageInteractionMetadata(bot, payload.triggering_interaction_metadata);
  }

  return callCustomizer('messageInteractionMetadata', bot, payload, metadata, {
    partial: extra?.partial ?? false,
  });
}

export function transformMessageCall(bot: Bot, payload: Partial<DiscordMessageCall>, extra?: { partial?: boolean }) {
  const call = {} as SetupDesiredProps<MessageCall, TransformersDesiredProperties, DesiredPropertiesBehavior>;
  const props = bot.transformers.desiredProperties.messageCall;

  if (props.participants && payload.participants) call.participants = payload.participants.map((x) => bot.transformers.snowflake(x));
  if (props.endedTimestamp && payload.ended_timestamp) call.endedTimestamp = Date.parse(payload.ended_timestamp);

  return callCustomizer('messageCall', bot, payload, call, {
    partial: extra?.partial ?? false,
  });
}

export function transformSharedClientTheme(bot: Bot, payload: Partial<DiscordSharedClientTheme>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.sharedClientTheme;
  const theme = {} as SetupDesiredProps<SharedClientTheme, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.colors && payload.colors) theme.colors = payload.colors;
  if (props.baseMix && payload.base_mix !== undefined) theme.baseMix = payload.base_mix;
  if (props.gradientAngle && payload.gradient_angle !== undefined) theme.gradientAngle = payload.gradient_angle;
  if (props.baseTheme && payload.base_theme !== undefined && payload.base_theme !== null) theme.baseTheme = payload.base_theme;

  return callCustomizer('sharedClientTheme', bot, payload, theme, {
    partial: extra?.partial ?? false,
  });
}

export function transformMessageActivity(bot: Bot, payload: Partial<DiscordMessageActivity>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.messageActivity;
  const activity = {} as SetupDesiredProps<MessageActivity, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type !== undefined) activity.type = payload.type;
  if (props.partyId && payload.party_id) activity.partyId = payload.party_id;

  return callCustomizer('messageActivity', bot, payload, activity, {
    partial: extra?.partial ?? false,
  });
}
