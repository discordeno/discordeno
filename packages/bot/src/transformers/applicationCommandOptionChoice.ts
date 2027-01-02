import type { DiscordApplicationCommandOptionChoice } from '@discordeno/types';
import type { Bot } from '../bot.js';
import { callCustomizer, type TransformerDraft } from '../transformers.js';
import type { ApplicationCommandOptionChoice } from './types.js';

export function transformApplicationCommandOptionChoice(
  bot: Bot,
  payload: Partial<DiscordApplicationCommandOptionChoice>,
  extra?: { partial?: boolean },
) {
  const props = bot.transformers.desiredProperties.applicationCommandOptionChoice;
  const applicationCommandOptionChoice = {} as TransformerDraft<ApplicationCommandOptionChoice>;

  if (props.name && payload.name) applicationCommandOptionChoice.name = payload.name;
  if (props.nameLocalizations && payload.name_localizations) applicationCommandOptionChoice.nameLocalizations = payload.name_localizations;
  if (props.value && payload.value !== undefined) applicationCommandOptionChoice.value = payload.value;

  return callCustomizer('applicationCommandOptionChoice', bot, payload, applicationCommandOptionChoice, {
    partial: extra?.partial ?? false,
  });
}
