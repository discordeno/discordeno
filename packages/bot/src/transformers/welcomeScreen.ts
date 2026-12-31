import type { DiscordWelcomeScreen, DiscordWelcomeScreenChannel } from '@discordeno/types';
import type { Bot } from '../bot.js';
import { callCustomizer, type TransformerDraft } from '../transformers.js';
import type { WelcomeScreen, WelcomeScreenChannel } from './types.js';

export function transformWelcomeScreen(bot: Bot, payload: Partial<DiscordWelcomeScreen>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.welcomeScreen;
  const welcomeScreen = {} as TransformerDraft<WelcomeScreen>;

  if (props.description && payload.description) welcomeScreen.description = payload.description;
  if (props.welcomeChannels && payload.welcome_channels)
    welcomeScreen.welcomeChannels = payload.welcome_channels.map((x) => bot.transformers.welcomeScreenChannel(bot, x));

  return callCustomizer('welcomeScreen', bot, payload, welcomeScreen, {
    partial: extra?.partial ?? false,
  });
}

export function transformWelcomeScreenChannel(bot: Bot, payload: Partial<DiscordWelcomeScreenChannel>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.welcomeScreenChannel;
  const welcomeScreenChannel = {} as TransformerDraft<WelcomeScreenChannel>;

  if (props.channelId && payload.channel_id) welcomeScreenChannel.channelId = bot.transformers.snowflake(payload.channel_id);
  if (props.description && payload.description) welcomeScreenChannel.description = payload.description;
  if (props.emojiId && payload.emoji_id) welcomeScreenChannel.emojiId = bot.transformers.snowflake(payload.emoji_id);
  if (props.emojiName && payload.emoji_name) welcomeScreenChannel.emojiName = payload.emoji_name;

  return callCustomizer('welcomeScreenChannel', bot, payload, welcomeScreenChannel, {
    partial: extra?.partial ?? false,
  });
}
