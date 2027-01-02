import type { DiscordGuildWidgetSettings } from '@discordeno/types';
import type { Bot } from '../bot.js';
import { callCustomizer, type TransformerDraft } from '../transformers.js';
import type { GuildWidgetSettings } from './types.js';

export function transformGuildWidgetSettings(bot: Bot, payload: Partial<DiscordGuildWidgetSettings>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.guildWidgetSettings;
  const guildWidgetSettings = {} as TransformerDraft<GuildWidgetSettings>;

  if (props.enabled && payload.enabled !== undefined) guildWidgetSettings.enabled = payload.enabled;
  if (props.channelId && payload.channel_id) guildWidgetSettings.channelId = payload.channel_id;

  return callCustomizer('guildWidgetSettings', bot, payload, guildWidgetSettings, {
    partial: extra?.partial ?? false,
  });
}
