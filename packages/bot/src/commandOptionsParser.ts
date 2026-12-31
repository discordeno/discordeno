import { ApplicationCommandOptionTypes } from '@discordeno/types';
import type { CompleteDesiredProperties, SetupDesiredProps, TransformerSymbol, TransformersDesiredProperties } from './desiredProperties.js';
import type { Attachment, Channel, Interaction, InteractionDataOption, Member, Role, User } from './transformers/types.js';

type CommandOptionsParserRequiredProps = {
  interaction: { data: true };
  interactionData: { options: true; resolved: true };
  interactionDataOption: {
    type: true;
    name: true;
    options: true;
    value: true;
  };
  interactionDataResolved: {
    channels: true;
    roles: true;
    users: true;
    members: true;
    attachments: true;
  };
};

/**
 * Parses the options of an interaction into a more usable format.
 *
 * This will recursively parse the options of an interaction, including subcommands and subcommand groups, into a nested object structure. The resulting object will have keys corresponding to the option names and values corresponding to the option values or nested objects for subcommands.
 *
 * @param interaction - The interaction object containing the options to be parsed.
 * @param options - The options of the interaction to be parsed. If not provided, the function will use the options from the interaction object.
 * @typeParam TProps - The desired properties to be applied to the parsed options. This should mostly be inferred by the interaction object!
 * @returns The parsed options of the interaction as a nested object structure, with keys corresponding to the option names and values corresponding to the option values or nested objects for subcommands.
 *
 * @remarks
 * This function requires a few desired properties to be set in order to work. It will give you a TS error otherwise. The required desired properties are:
 * - `interaction.data`
 * - `interactionData.options`
 * - `interactionData.resolved`
 * - `interactionDataOption.type`
 * - `interactionDataOption.name`
 * - `interactionDataOption.options`
 * - `interactionDataOption.value`
 * - `interactionDataResolved.channels`
 * - `interactionDataResolved.roles`
 * - `interactionDataResolved.users`
 * - `interactionDataResolved.members`
 * - `interactionDataResolved.attachments`
 *
 * Note: The required props can be checked in the `CommandOptionsParserRequiredProps` type in the source code.
 *
 * @example
 * ```ts
 * const parsedOptions = commandOptionsParser(interaction);
 * ```
 */
export function commandOptionsParser<TProps extends TransformersDesiredProperties & CommandOptionsParserRequiredProps>(
  interaction: SetupDesiredProps<Interaction, TProps>,
  options?: SetupDesiredProps<InteractionDataOption, TProps>[],
): ParsedInteractionOption<TProps> {
  // These type get aliases as being fairly long they make the code hard to read.
  type InteractionType = SetupDesiredProps<Interaction, CompleteDesiredProperties<CommandOptionsParserRequiredProps>>;
  type InteractionOptionType = SetupDesiredProps<InteractionDataOption, CompleteDesiredProperties<CommandOptionsParserRequiredProps>>;

  // This is required as typescript can't figure out the properties of these objects
  const _interaction = interaction as InteractionType;
  const _options = options ? (options as InteractionOptionType[]) : (_interaction.data?.options ?? []);

  if (!_interaction.data) return {};
  const args: ParsedInteractionOption<TProps> = {};

  for (const option of _options) {
    switch (option.type) {
      case ApplicationCommandOptionTypes.SubCommandGroup:
      case ApplicationCommandOptionTypes.SubCommand:
        args[option.name] = commandOptionsParser(_interaction, option.options ?? []) as InteractionResolvedData<TProps>;
        break;
      case ApplicationCommandOptionTypes.Channel:
        args[option.name] = _interaction.data.resolved?.channels?.get(BigInt(option.value!)) as InteractionResolvedData<TProps>;
        break;
      case ApplicationCommandOptionTypes.Role:
        args[option.name] = _interaction.data.resolved?.roles?.get(BigInt(option.value!)) as InteractionResolvedData<TProps>;
        break;
      case ApplicationCommandOptionTypes.User:
        args[option.name] = {
          user: _interaction.data.resolved?.users?.get(BigInt(option.value!)) as InteractionResolvedData<TProps>,
          member: _interaction.data.resolved?.members?.get(BigInt(option.value!)) as InteractionResolvedData<TProps>,
        };
        break;
      case ApplicationCommandOptionTypes.Attachment:
        args[option.name] = _interaction.data.resolved?.attachments?.get(BigInt(option.value!)) as InteractionResolvedData<TProps>;
        break;
      case ApplicationCommandOptionTypes.Mentionable:
        // Mentionable are roles or users
        args[option.name] = (_interaction.data.resolved?.roles?.get(BigInt(option.value!)) as ParsedInteractionOption<TProps>[string]) ?? {
          user: _interaction.data.resolved?.users?.get(BigInt(option.value!)) as InteractionResolvedData<TProps>,
          member: _interaction.data.resolved?.members?.get(BigInt(option.value!)) as InteractionResolvedData<TProps>,
        };
        break;
      default:
        args[option.name] = option.value as InteractionResolvedData<TProps>;
    }
  }

  return args;
}

export interface ParsedInteractionOption<TProps extends TransformersDesiredProperties> {
  [key: string]: InteractionResolvedData<TProps>;
}

export type InteractionResolvedData<TProps extends TransformersDesiredProperties> =
  | string
  | number
  | boolean
  | InteractionResolvedDataUser<TProps>
  | InteractionResolvedDataChannel<TProps>
  | SetupDesiredProps<Role, TProps>
  | SetupDesiredProps<Attachment, TProps>
  | ParsedInteractionOption<TProps>;

export interface InteractionResolvedDataUser<TProps extends TransformersDesiredProperties> {
  user: SetupDesiredProps<User, TProps>;
  member?: InteractionResolvedDataMember<TProps>;
}

/** @private This is subject to breaking changes without notice. */
export type InteractionResolvedDataChannelKeys =
  | 'id'
  | 'name'
  | 'type'
  | 'permissions'
  | 'lastMessageId'
  | 'lastPinTimestamp'
  | 'nsfw'
  | 'parentId'
  | 'guildId'
  | 'flags'
  | 'rateLimitPerUser'
  | 'topic'
  | 'position'
  | 'threadMetadata'
  | typeof TransformerSymbol;

export type InteractionResolvedDataChannel<TProps extends TransformersDesiredProperties> = Pick<
  SetupDesiredProps<Channel, TProps>,
  Extract<keyof SetupDesiredProps<Channel, TProps>, InteractionResolvedDataChannelKeys>
>;

export type InteractionResolvedDataMember<TProps extends TransformersDesiredProperties> = Omit<
  SetupDesiredProps<Member, TProps>,
  'user' | 'deaf' | 'mute'
>;

/** @deprecated Use {@link InteractionResolvedDataUser} */
export interface InteractionResolvedUser {
  user: User;
  member: InteractionResolvedMember;
}

/** @deprecated Use {@link InteractionResolvedDataChannel} */
export type InteractionResolvedChannel = Pick<Channel, InteractionResolvedDataChannelKeys>;

/** @deprecated Use {@link InteractionResolvedDataMember} */
export type InteractionResolvedMember = Omit<Member, 'user' | 'deaf' | 'mute'>;
