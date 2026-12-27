import { ApplicationCommandOptionTypes } from '@discordeno/types';
import type { CompleteDesiredProperties, DesiredPropertiesBehavior, SetupDesiredProps, TransformersDesiredProperties } from './desiredProperties.js';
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
 * @param interaction The interaction object containing the options to be parsed.
 * @param options The options of the interaction to be parsed. If not provided, the function will use the options from the interaction object.
 * @typeParam TProps The desired properties to be applied to the parsed options. This should mostly be inferred by the interaction object!
 * @typeParam TBehavior The behavior of the desired properties. This should mostly be inferred by the interaction object!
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
export function commandOptionsParser<
  TProps extends TransformersDesiredProperties & CommandOptionsParserRequiredProps,
  TBehavior extends DesiredPropertiesBehavior,
>(
  interaction: SetupDesiredProps<Interaction, TProps, TBehavior>,
  options?: SetupDesiredProps<InteractionDataOption, TProps, TBehavior>[],
): ParsedInteractionOption<TProps, TBehavior> {
  // These type get aliases as being fairly long they they make the code hard to read.
  type InteractionType = SetupDesiredProps<
    Interaction,
    CompleteDesiredProperties<CommandOptionsParserRequiredProps>,
    DesiredPropertiesBehavior.RemoveKey
  >;
  type InteractionOptionType = SetupDesiredProps<
    InteractionDataOption,
    CompleteDesiredProperties<CommandOptionsParserRequiredProps>,
    DesiredPropertiesBehavior.RemoveKey
  >;

  // This is necessary as typescript gets really confused when using __interaction alone, as it will say that 'data' does not exist despite it surely exist since we have the &
  const _interaction = interaction as unknown as InteractionType;
  const _options = options ? (options as unknown as InteractionOptionType[]) : (_interaction.data?.options ?? []);

  if (!_interaction.data) return {};

  const args: ParsedInteractionOption<TProps, TBehavior> = {};

  for (const option of _options) {
    switch (option.type) {
      case ApplicationCommandOptionTypes.SubCommandGroup:
      case ApplicationCommandOptionTypes.SubCommand:
        args[option.name] = commandOptionsParser(_interaction, option.options ?? []) as InteractionResolvedData<TProps, TBehavior>;
        break;
      case ApplicationCommandOptionTypes.Channel:
        args[option.name] = _interaction.data.resolved?.channels?.get(BigInt(option.value!)) as InteractionResolvedData<TProps, TBehavior>;
        break;
      case ApplicationCommandOptionTypes.Role:
        args[option.name] = _interaction.data.resolved?.roles?.get(BigInt(option.value!)) as InteractionResolvedData<TProps, TBehavior>;
        break;
      case ApplicationCommandOptionTypes.User:
        args[option.name] = {
          user: _interaction.data.resolved?.users?.get(BigInt(option.value!)) as InteractionResolvedData<TProps, TBehavior>,
          member: _interaction.data.resolved?.members?.get(BigInt(option.value!)) as InteractionResolvedData<TProps, TBehavior>,
        };
        break;
      case ApplicationCommandOptionTypes.Attachment:
        args[option.name] = _interaction.data.resolved?.attachments?.get(BigInt(option.value!)) as InteractionResolvedData<TProps, TBehavior>;
        break;
      case ApplicationCommandOptionTypes.Mentionable:
        // Mentionable are roles or users
        args[option.name] = (_interaction.data.resolved?.roles?.get(BigInt(option.value!)) as ParsedInteractionOption<TProps, TBehavior>[string]) ?? {
          user: _interaction.data.resolved?.users?.get(BigInt(option.value!)) as InteractionResolvedData<TProps, TBehavior>,
          member: _interaction.data.resolved?.members?.get(BigInt(option.value!)) as InteractionResolvedData<TProps, TBehavior>,
        };
        break;
      default:
        args[option.name] = option.value as InteractionResolvedData<TProps, TBehavior>;
    }
  }

  return args;
}

export interface ParsedInteractionOption<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> {
  [key: string]: InteractionResolvedData<TProps, TBehavior>;
}

export type InteractionResolvedData<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> =
  | string
  | number
  | boolean
  | InteractionResolvedDataUser<TProps, TBehavior>
  | InteractionResolvedDataChannel<TProps, TBehavior>
  | SetupDesiredProps<Role, TProps, TBehavior>
  | SetupDesiredProps<Attachment, TProps, TBehavior>
  | ParsedInteractionOption<TProps, TBehavior>;

export interface InteractionResolvedDataUser<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> {
  user: SetupDesiredProps<User, TProps, TBehavior>;
  member?: InteractionResolvedDataMember<TProps, TBehavior>;
}

export type InteractionResolvedDataChannel<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> = Pick<
  SetupDesiredProps<Channel, TProps, TBehavior>,
  Extract<
    keyof SetupDesiredProps<Channel, TProps, TBehavior>,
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
  >
>;

export type InteractionResolvedDataMember<TProps extends TransformersDesiredProperties, TBehavior extends DesiredPropertiesBehavior> = Omit<
  SetupDesiredProps<Member, TProps, TBehavior>,
  'user' | 'deaf' | 'mute'
>;

/** @deprecated Use {@link InteractionResolvedDataUser} */
export interface InteractionResolvedUser {
  user: User;
  member: InteractionResolvedMember;
}

/** @deprecated Use {@link InteractionResolvedDataChannel} */
export type InteractionResolvedChannel = Pick<
  Channel,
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
>;

/** @deprecated Use {@link InteractionResolvedDataMember} */
export type InteractionResolvedMember = Omit<Member, 'user' | 'deaf' | 'mute'>;
