import type { DiscordVoiceRegion } from '@discordeno/types';
import type { Bot } from '../bot.js';
import { callCustomizer, type TransformerDraft } from '../transformers.js';
import type { VoiceRegion } from './types.js';

export function transformVoiceRegion(bot: Bot, payload: Partial<DiscordVoiceRegion>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.voiceRegion;
  const voiceRegion = {} as TransformerDraft<VoiceRegion>;

  if (props.id && payload.id) voiceRegion.id = payload.id;
  if (props.name && payload.name) voiceRegion.name = payload.name;
  if (props.optimal && payload.optimal !== undefined) voiceRegion.optimal = payload.optimal;
  if (props.deprecated && payload.deprecated !== undefined) voiceRegion.deprecated = payload.deprecated;
  if (props.custom && payload.custom !== undefined) voiceRegion.custom = payload.custom;

  return callCustomizer('voiceRegion', bot, payload, voiceRegion, {
    partial: extra?.partial ?? false,
  });
}
