/**
 * Types for:
 * - https://docs.discord.com/developers/interactions/receiving-and-responding
 * - https://docs.discord.com/developers/interactions/application-commands
 */

import type { DiscordApplicationIntegrationType } from '../discord/application.js';
import type {
  ApplicationCommandTypes,
  DiscordApplicationCommandOption,
  DiscordApplicationCommandOptionChoice,
  DiscordInteractionContextType,
  DiscordInteractionEntryPointCommandHandlerType,
  InteractionResponseTypes,
} from '../discord/interactions.js';
import type { DiscordAttachment, DiscordEmbed, MessageFlags } from '../discord/message.js';
import type { Localization } from '../discord/reference.js';
import type { BigString, Camelize } from '../shared.js';
import type { MessageComponents } from './components.js';
import type { AllowedMentions } from './message.js';
import type { CreatePoll } from './poll.js';
import type { FileContent } from './reference.js';

/** https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-response-object-interaction-response-structure */
export interface InteractionResponse {
  /** The type of response */
  type: InteractionResponseTypes;
  /** An optional response message */
  data?: InteractionCallbackData;
}

// Since this is a merge of 3 types, the properties appear in order of their first appearance in the 3 types
/**
 * - https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-response-object-messages
 * - https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-response-object-autocomplete
 * - https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-response-object-modal
 */
export interface InteractionCallbackData {
  // Messages
  /** True if this is a TTS message */
  tts?: boolean;
  /**
   * The message contents
   *
   * @remarks
   * Maximum 2000 characters.
   */
  content?: string;
  /**
   * Embedded `rich` content
   *
   * @remarks
   * Maximum 6000 characters.
   */
  embeds?: Camelize<DiscordEmbed>[];
  /** Allowed mentions for the message */
  allowedMentions?: AllowedMentions;
  /**
   * Message flags combined as a bit field (only `SUPPRESS_EMBEDS`, `EPHEMERAL`, `IS_COMPONENTS_V2`, `IS_VOICE_MESSAGE` and `SUPPRESS_NOTIFICATIONS` can be set)
   *
   * @see {@link MessageFlags}
   */
  flags?: number;
  /** The components you would like to have sent in this message */
  components?: MessageComponents;
  /** Attachment objects with filename and description */
  attachments?: Pick<DiscordAttachment, 'filename' | 'description' | 'id'>[];
  /** The contents of the files being sent */
  files?: FileContent[];
  /** Details about the poll */
  poll?: CreatePoll;

  // Autocomplete
  /**
   * Autocomplete choices
   *
   * @remarks
   * Maximum 25 choices.
   */
  choices?: Camelize<DiscordApplicationCommandOptionChoice>[];

  // Modal
  /**
   * The customId you want to use for this modal response.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId?: string;
  /** The title you want to use for this modal response. */
  title?: string;
}

/** https://docs.discord.com/developers/interactions/receiving-and-responding#create-interaction-response-query-string-params */
export interface InteractionCallbackOptions {
  withResponse?: boolean;
}

/** https://docs.discord.com/developers/interactions/application-commands#get-global-application-commands-query-string-params */
export interface GetGlobalApplicationCommandsOptions {
  /**
   * Whether to include full localization dictionaries (`nameLocalizations` and `descriptionLocalizations`) in the returned objects, instead of the `nameLocalized` and `descriptionLocalized` fields.
   *
   * @default false
   */
  withLocalizations?: boolean;
}

/**
 * Documented implicitly by the description of the `applications.commands.update` Oauth2 scope
 *
 * @see {@link https://docs.discord.com/developers/topics/oauth2#shared-resources-oauth2-scopes}
 */
export interface CreateGlobalApplicationCommandOptions {
  /** The bearer token of the developer of the application */
  bearerToken: string;
}

/**
 * - https://docs.discord.com/developers/interactions/application-commands#create-global-application-command-json-params
 * - https://docs.discord.com/developers/interactions/application-commands#create-guild-application-command-json-params
 */
export interface CreateApplicationCommand {
  /**
   * Name of command
   *
   * @remarks
   * Between 1-32 characters.
   *
   * `ApplicationCommandTypes.ChatInput` command names must match the following regex `^[-_\u02BC\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}$` with the unicode flag set.
   * If there is a lowercase variant of any letters used, you must use those.
   * Characters with no lowercase variants and/or uncased letters are still allowed.
   *
   * `ApplicationCommandTypes.User` and `ApplicationCommandTypes.Message` commands may be mixed case and can include spaces.
   */
  name: string;
  /** Localization object for the `name` field. Values follow the same restrictions as `name` */
  nameLocalizations?: Localization | null;
  /**
   * Description of the command
   *
   * @remarks
   * Between 1-100 characters.
   */
  description?: string;
  /** Localization object for the `description` field. Values follow the same restrictions as `description` */
  descriptionLocalizations?: Localization | null;
  /**
   * Parameters for the command
   *
   * @remarks
   * This is only valid in commands of type {@link ApplicationCommandTypes.ChatInput | ChatInput}.
   */
  options?: Camelize<DiscordApplicationCommandOption[]>;
  /** Set of permissions represented as a bit set */
  defaultMemberPermissions?: string | null;
  /**
   * Indicates whether the command is available in DMs with the app, only for globally-scoped commands.
   *
   * @default true
   *
   * @deprecated use {@link contexts} instead
   */
  dmPermission?: boolean | null;
  /**
   * Replaced by default_member_permissions and will be deprecated in the future. Indicates whether the command is enabled by default when the app is added to a guild.
   *
   * @default true
   */
  defaultPermission?: boolean;
  /**
   * Integration types where the command is available
   *
   * @remarks
   * This value is available only for globally-scoped commands.
   *
   * @default the application configured contexts
   */
  integrationTypes?: DiscordApplicationIntegrationType[];
  /**
   * Interaction context types where the command is available.
   *
   * @remarks
   * This value is available only for globally-scoped commands.
   */
  contexts?: DiscordInteractionContextType[];
  /**
   * Type of command
   *
   * @default ApplicationCommandTypes.ChatInput
   */
  type?: ApplicationCommandTypes;
  /**
   * Indicates whether the command is age-restricted
   *
   * @default false
   */
  nsfw?: boolean;
  /**
   * Determines whether the interaction is handled by the app's interactions handler or by Discord
   *
   * @remarks
   * Only for `PRIMARY_ENTRY_POINT` commands.
   *
   * This is only available for globally-scoped commands and is not available for guild-scoped commands.
   */
  handler?: DiscordInteractionEntryPointCommandHandlerType;
}

/**
 * Documented implicitly by the description of the `applications.commands.update` Oauth2 scope
 *
 * @see {@link https://docs.discord.com/developers/topics/oauth2#shared-resources-oauth2-scopes}
 */
export interface UpsertGlobalApplicationCommandOptions {
  /** The bearer token of the developer of the application */
  bearerToken: string;
}

/**
 * Documented implicitly by the description of the `applications.commands.update` Oauth2 scope
 *
 * @see {@link https://docs.discord.com/developers/topics/oauth2#shared-resources-oauth2-scopes}
 */
export interface CreateGuildApplicationCommandOptions {
  /** The bearer token of the developer of the application */
  bearerToken: string;
}

/** https://docs.discord.com/developers/interactions/application-commands#get-guild-application-commands-query-string-params */
export interface GetGuildApplicationCommandsOptions {
  /**
   * Whether to include full localization dictionaries (`nameLocalizations` and `descriptionLocalizations`) in the returned objects, instead of the `nameLocalized` and `descriptionLocalized` fields.
   *
   * @default false
   */
  withLocalizations?: boolean;
}

/**
 * Documented implicitly by the description of the `applications.commands.update` Oauth2 scope
 *
 * @see {@link https://docs.discord.com/developers/topics/oauth2#shared-resources-oauth2-scopes}
 */
export interface UpsertGuildApplicationCommandOptions {
  /** The bearer token of the developer of the application */
  bearerToken: string;
}

/**
 * Additional properties for:
 * - https://docs.discord.com/developers/interactions/application-commands#get-guild-application-command-permissions
 * - https://docs.discord.com/developers/interactions/application-commands#edit-application-command-permissions
 *
 * The access token is documented implicitly by the description of the `applications.commands.update` Oauth2 scope
 *
 * @see {@link https://docs.discord.com/developers/topics/oauth2#shared-resources-oauth2-scopes}
 */
export interface GetApplicationCommandPermissionOptions {
  /**
   * Access token of the user
   *
   * @remarks
   * Requires the `applications.commands.permissions.update` scope.
   */
  accessToken: string;
  /** Id of the application */
  applicationId: BigString;
}
