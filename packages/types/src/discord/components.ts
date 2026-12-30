/** Types for: https://docs.discord.com/developers/components/reference */

import type { Require } from '../shared.js';
import type { ChannelTypes } from './channel.js';
import type { DiscordEmoji } from './emoji.js';
import type { DiscordInteractionDataResolved } from './interactions.js';

/** https://docs.discord.com/developers/components/reference#component-object-component-types */
export enum MessageComponentTypes {
  /** A container for other components */
  ActionRow = 1,
  /** A button object */
  Button,
  /** A select menu for picking from choices */
  StringSelect,
  /** A text input object */
  TextInput,
  /** Select menu for users */
  UserSelect,
  /** Select menu for roles */
  RoleSelect,
  /** Select menu for users and roles */
  MentionableSelect,
  /** Select menu for channels */
  ChannelSelect,
  /** Container to display text alongside an accessory component */
  Section,
  /** Markdown text */
  TextDisplay,
  /** Small image that can be used as an accessory */
  Thumbnail,
  /** Display images and other media */
  MediaGallery,
  /** Displays an attached file */
  File,
  /** Component to add vertical padding between other components */
  Separator,
  /** Container that visually groups a set of components */
  Container = 17,
  /** Container associating a label and description with a component */
  Label,
  /** Component for uploading files */
  FileUpload,
  /** An interactive component for selecting exactly one option from a defined list */
  RadioGroup = 21,
  /** An interactive component for selecting one or many options via checkboxes */
  CheckboxGroup = 22,
  /** A single interactive component for yes/no style questions */
  Checkbox = 23,
  /** Expandable group of components */
  Collapsible = 24,
  /** Menu for additional actions */
  OverflowMenu = 25,
  /** Action item for an Overflow Menu */
  MenuActionItem = 26,
  /** Color selection input */
  ColorPicker = 28,
}

export type DiscordMessageComponents = DiscordMessageComponent[];
export type DiscordMessageComponent =
  | DiscordActionRow
  | DiscordStringSelectComponent
  | DiscordUserSelectComponent
  | DiscordRoleSelectComponent
  | DiscordMentionableSelectComponent
  | DiscordChannelSelectComponent
  | DiscordButtonComponent
  | DiscordTextInputComponent
  | DiscordSectionComponent
  | DiscordTextDisplayComponent
  | DiscordThumbnailComponent
  | DiscordMediaGalleryComponent
  | DiscordSeparatorComponent
  | DiscordContainerComponent
  | DiscordFileComponent
  | DiscordLabelComponent
  | DiscordFileUploadComponent
  | DiscordRadioGroupComponent
  | DiscordCheckboxGroupComponent
  | DiscordCheckboxComponent
  | DiscordCollapsibleComponent
  | DiscordOverflowMenuComponent
  | DiscordMenuActionItemComponent
  | DiscordColorPickerComponent;

export type DiscordMessageComponentFromModalInteractionResponse =
  | DiscordTextInputInteractionResponse
  | DiscordTextDisplayInteractionResponse
  | DiscordLabelInteractionResponse
  | DiscordRadioGroupInteractionResponse
  | DiscordCheckboxGroupInteractionResponse
  | DiscordCheckboxInteractionResponse
  | DiscordColorPickerInteractionResponse
  | DiscordRoleSelectInteractionResponseFromModal
  | DiscordUserSelectInteractionResponseFromModal
  | DiscordStringSelectInteractionResponseFromModal
  | DiscordChannelSelectInteractionResponseFromModal
  | DiscordMentionableSelectInteractionResponseFromModal;

export type DiscordMessageComponentFromMessageComponentInteractionResponse =
  | DiscordRoleSelectInteractionResponseFromMessageComponent
  | DiscordUserSelectInteractionResponseFromMessageComponent
  | DiscordStringSelectInteractionResponseFromMessageComponent
  | DiscordChannelSelectInteractionResponseFromMessageComponent
  | DiscordMentionableSelectInteractionResponseFromMessageComponent;

/** https://docs.discord.com/developers/components/reference#anatomy-of-a-component */
export interface DiscordBaseComponent {
  /** The type of the component */
  type: MessageComponentTypes;
  /** 32 bit integer used as an optional identifier for component */
  id?: number;
}

/** https://docs.discord.com/developers/components/reference#action-row-action-row-structure */
export interface DiscordActionRow extends DiscordBaseComponent {
  type: MessageComponentTypes.ActionRow;

  /**
   * The components in this row
   *
   * @remarks
   * Maximum 5 button and overflow menu components, a single select component or a single text input component.
   *
   * Using a {@link DiscordTextInputComponent} inside the Action Row is deprecated,
   * use a {@link DiscordLabelComponent} for modals.
   */
  components: (
    | DiscordButtonComponent
    | DiscordOverflowMenuComponent
    | DiscordStringSelectComponent
    | DiscordUserSelectComponent
    | DiscordRoleSelectComponent
    | DiscordMentionableSelectComponent
    | DiscordChannelSelectComponent
    | DiscordTextInputComponent
  )[];
}

/** https://docs.discord.com/developers/components/reference#button-button-structure */
export interface DiscordButtonComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Button;

  /** For different styles/colors of the buttons */
  style: ButtonStyles;
  /**
   * Text that appears on the button
   *
   * @remarks
   * Maximum 80 characters.
   *
   * A button of style {@link ButtonStyles.Premium | Premium} cannot have a label.
   */
  label?: string;
  /**
   * Emoji object that includes fields of name, id, and animated supporting unicode and custom emojis.
   *
   * @remarks
   * A button of style {@link ButtonStyles.Premium | Premium} cannot have an emoji.
   */
  emoji?: Partial<Pick<DiscordEmoji, 'id' | 'name' | 'animated'>>;
  /**
   * A dev-defined unique string sent on click
   *
   * @remarks
   * Between 1-100 characters.
   *
   * A button of style {@link ButtonStyles.Link | Link} or {@link ButtonStyles.Premium | Premium} cannot have a custom_id.
   */
  custom_id?: string;
  /**
   * Identifier for a purchasable SKU
   *
   * @remarks
   * Buttons of style {@link ButtonStyles.Premium | Premium} must have a sku_id, any other button with a different style can not have a sku_id.
   */
  sku_id?: string;
  /**
   * Url for {@link ButtonStyles.Link | link} buttons that can navigate a user to the web.
   *
   * @remarks
   * Maximum 512 characters.
   *
   * Buttons of style {@link ButtonStyles.Link | Link} must have an url, any other button with a different style can not have an url.
   */
  url?: string;
  /** Whether or not this button is disabled */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#button-button-styles */
export enum ButtonStyles {
  /** A blurple button */
  Primary = 1,
  /** A grey button */
  Secondary,
  /** A green button */
  Success,
  /** A red button */
  Danger,
  /** A button that navigates to a URL */
  Link,
  /** A blurple button to show a Premium item in the shop */
  Premium,
}

/** https://docs.discord.com/developers/components/reference#string-select-string-select-structure */
export interface DiscordStringSelectComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.StringSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * The choices!
   *
   * @remarks
   * Maximum 25 items.
   */
  options: DiscordSelectOption[];
  /**
   * A custom placeholder text if nothing is selected.
   *
   * @remarks
   * Maximum 150 characters.
   */
  placeholder?: string;
  /**
   * The minimum number of items that must be chosen.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  min_values?: number;
  /**
   * The maximum number of items that can be chosen.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  max_values?: number;
  /**
   * Whether this component is required to be filled
   *
   * @remarks
   * This value is only valid for string select menus in modals.
   *
   * @default true
   */
  required?: boolean;
  /**
   * Whether select menu is disabled
   *
   * @remarks
   * This value cannot be set for select menus in modals.
   *
   * @default false
   */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#string-select-select-option-structure */
export interface DiscordSelectOption {
  /**
   * The user-facing name of the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  label: string;
  /**
   * The dev-defined value of the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  value: string;
  /**
   * An additional description of the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  description?: string;
  /** The id, name, and animated properties of an emoji. */
  emoji?: Partial<Pick<DiscordEmoji, 'id' | 'name' | 'animated'>>;
  /** Will render this option as already-selected by default. */
  default?: boolean;
}

/** https://docs.discord.com/developers/components/reference#string-select-string-select-interaction-response-structure */
export interface DiscordStringSelectInteractionResponse {
  /**
   * @remarks
   * This is only returned for interaction responses from modals.
   */
  type?: MessageComponentTypes.StringSelect;
  /**
   * @remarks
   * This is only returned for interaction responses from message interactions.
   */
  component_type?: MessageComponentTypes.StringSelect;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the string select menu */
  custom_id: string;
  /** The text of the selected options */
  values: string[];
}

/** https://docs.discord.com/developers/components/reference#string-select-string-select-interaction-response-structure */
export type DiscordStringSelectInteractionResponseFromModal = Require<Omit<DiscordStringSelectInteractionResponse, 'component_type'>, 'type'>;
/** https://docs.discord.com/developers/components/reference#string-select-string-select-interaction-response-structure */
export type DiscordStringSelectInteractionResponseFromMessageComponent = Require<
  Omit<DiscordStringSelectInteractionResponse, 'type'>,
  'component_type'
>;

/** https://docs.discord.com/developers/components/reference#text-input-text-input-structure */
export interface DiscordTextInputComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.TextInput;

  /**
   * The customId of the InputText
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /** The style of the InputText */
  style: TextStyles;
  /**
   * The label of the InputText.
   *
   * @remarks
   * Maximum 45 characters.
   *
   * @deprecated Use the `label` and `description` from the {@link DiscordLabelComponent}
   */
  label?: string;
  /** The minimum length of the text the user has to provide */
  min_length?: number;
  /** The maximum length of the text the user has to provide */
  max_length?: number;
  /**
   * Whether this component is required to be filled
   *
   * @default true
   */
  required?: boolean;
  /** Pre-filled value for input text. */
  value?: string;
  /** The placeholder of the InputText */
  placeholder?: string;
}

/** https://docs.discord.com/developers/components/reference#text-input-text-input-styles */
export enum TextStyles {
  /** Intended for short single-line text */
  Short = 1,
  /** Intended for much longer inputs */
  Paragraph = 2,
}

/** https://docs.discord.com/developers/components/reference#text-input-text-input-interaction-response-structure */
export interface DiscordTextInputInteractionResponse {
  type: MessageComponentTypes.TextInput;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the text input */
  custom_id: string;
  /** The user's input text */
  value: string;
}

/** https://docs.discord.com/developers/components/reference#user-select-user-select-structure */
export interface DiscordUserSelectComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.UserSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * A custom placeholder text if nothing is selected.
   *
   * @remarks
   * Maximum 150 characters.
   */
  placeholder?: string;
  /**
   * List of default values for auto-populated select menu components
   *
   * @remarks
   * The number of default values must be in the range defined by `min_values` and `max_values`.
   */
  default_values?: DiscordSelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be chosen.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  min_values?: number;
  /**
   * The maximum number of items that can be chosen.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  max_values?: number;
  /**
   * Whether this component is required to be filled
   *
   * @remarks
   * This value is only valid for user select menus in modals.
   *
   * @default true
   */
  required?: boolean;
  /**
   * Whether select menu is disabled
   *
   * @remarks
   * This value cannot be set for select menus in modals.
   *
   * @default false
   */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#user-select-select-default-value-structure */
export interface DiscordSelectMenuDefaultValue {
  /** ID of a user, role, or channel */
  id: string;
  /** Type of value that id represents. */
  type: 'user' | 'role' | 'channel';
}

/** https://docs.discord.com/developers/components/reference#user-select-user-select-interaction-response-structure */
export interface DiscordUserSelectInteractionResponse {
  /**
   * @remarks
   * This is only returned for interaction responses from modals.
   */
  type?: MessageComponentTypes.UserSelect;
  /**
   * @remarks
   * This is only returned for interaction responses from message interactions.
   */
  component_type?: MessageComponentTypes.UserSelect;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the user select */
  custom_id: string;
  /** Resolved entities from selected options */
  resolved: DiscordInteractionDataResolved;
  /** IDs of the selected users */
  values: string[];
}

/** https://docs.discord.com/developers/components/reference#user-select-user-select-interaction-response-structure */
export type DiscordUserSelectInteractionResponseFromModal = Require<Omit<DiscordUserSelectInteractionResponse, 'component_type'>, 'type'>;
/** https://docs.discord.com/developers/components/reference#user-select-user-select-interaction-response-structure */
export type DiscordUserSelectInteractionResponseFromMessageComponent = Require<Omit<DiscordUserSelectInteractionResponse, 'type'>, 'component_type'>;

/** https://docs.discord.com/developers/components/reference#role-select-role-select-structure */
export interface DiscordRoleSelectComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.RoleSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * A custom placeholder text if nothing is selected.
   *
   * @remarks
   * Maximum 150 characters.
   */
  placeholder?: string;
  /**
   * List of default values for auto-populated select menu components
   *
   * @remarks
   * The number of default values must be in the range defined by `min_values` and `max_values`.
   */
  default_values?: DiscordSelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be chosen.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  min_values?: number;
  /**
   * The maximum number of items that can be chosen.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  max_values?: number;
  /**
   * Whether this component is required to be filled
   *
   * @remarks
   * This value is only valid for role select menus in modals.
   *
   * @default true
   */
  required?: boolean;
  /**
   * Whether select menu is disabled
   *
   * @remarks
   * This value cannot be set for select menus in modals.
   *
   * @default false
   */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#role-select-role-select-interaction-response-structure */
export interface DiscordRoleSelectInteractionResponse {
  /**
   * @remarks
   * This is only returned for interaction responses from modals.
   */
  type?: MessageComponentTypes.RoleSelect;
  /**
   * @remarks
   * This is only returned for interaction responses from message interactions.
   */
  component_type?: MessageComponentTypes.RoleSelect;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the role select */
  custom_id: string;
  /** Resolved entities from selected options */
  resolved: DiscordInteractionDataResolved;
  /** IDs of the selected roles */
  values: string[];
}

/** https://docs.discord.com/developers/components/reference#role-select-role-select-interaction-response-structure */
export type DiscordRoleSelectInteractionResponseFromModal = Require<Omit<DiscordRoleSelectInteractionResponse, 'component_type'>, 'type'>;
/** https://docs.discord.com/developers/components/reference#role-select-role-select-interaction-response-structure */
export type DiscordRoleSelectInteractionResponseFromMessageComponent = Require<Omit<DiscordRoleSelectInteractionResponse, 'type'>, 'component_type'>;

/** https://docs.discord.com/developers/components/reference#mentionable-select-mentionable-select-structure */
export interface DiscordMentionableSelectComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.MentionableSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * A custom placeholder text if nothing is selected.
   *
   * @remarks
   * Maximum 150 characters.
   */
  placeholder?: string;
  /**
   * List of default values for auto-populated select menu components
   *
   * @remarks
   * The number of default values must be in the range defined by `min_values` and `max_values`.
   */
  default_values?: DiscordSelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be chosen.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  min_values?: number;
  /**
   * The maximum number of items that can be chosen.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  max_values?: number;
  /**
   * Whether this component is required to be filled
   *
   * @remarks
   * This value is only valid for mentionable select menus in modals.
   *
   * @default true
   */
  required?: boolean;
  /**
   * Whether select menu is disabled
   *
   * @remarks
   * This value cannot be set for select menus in modals.
   *
   * @default false
   */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#mentionable-select-mentionable-select-interaction-response-structure */
export interface DiscordMentionableSelectInteractionResponse {
  /**
   * @remarks
   * This is only returned for interaction responses from modals.
   */
  type?: MessageComponentTypes.MentionableSelect;
  /**
   * @remarks
   * This is only returned for interaction responses from message interactions.
   */
  component_type?: MessageComponentTypes.MentionableSelect;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the mentionable select */
  custom_id: string;
  /** Resolved entities from selected options */
  resolved: DiscordInteractionDataResolved;
  /** IDs of the selected mentionables */
  values: string[];
}

/** https://docs.discord.com/developers/components/reference#mentionable-select-mentionable-select-interaction-response-structure */
export type DiscordMentionableSelectInteractionResponseFromModal = Require<
  Omit<DiscordMentionableSelectInteractionResponse, 'component_type'>,
  'type'
>;
/** https://docs.discord.com/developers/components/reference#mentionable-select-mentionable-select-interaction-response-structure */
export type DiscordMentionableSelectInteractionResponseFromMessageComponent = Require<
  Omit<DiscordMentionableSelectInteractionResponse, 'type'>,
  'component_type'
>;

/** https://docs.discord.com/developers/components/reference#channel-select-channel-select-structure */
export interface DiscordChannelSelectComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.ChannelSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /** List of channel types to include in the options list */
  channel_types?: ChannelTypes[];
  /**
   * A custom placeholder text if nothing is selected.
   *
   * @remarks
   * Maximum 150 characters.
   */
  placeholder?: string;
  /**
   * List of default values for auto-populated select menu components
   *
   * @remarks
   * The number of default values must be in the range defined by `min_values` and `max_values`.
   */
  default_values?: DiscordSelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be chosen.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  min_values?: number;
  /**
   * The maximum number of items that can be chosen.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  max_values?: number;
  /**
   * Whether this component is required to be filled
   *
   * @remarks
   * This value is only valid for channel select menus in modals.
   *
   * @default true
   */
  required?: boolean;
  /**
   * Whether select menu is disabled
   *
   * @remarks
   * This value cannot be set for select menus in modals.
   *
   * @default false
   */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#channel-select-channel-select-interaction-response-structure */
export interface DiscordChannelSelectInteractionResponse {
  /**
   * @remarks
   * This is only returned for interaction responses from modals.
   */
  type?: MessageComponentTypes.ChannelSelect;
  /**
   * @remarks
   * This is only returned for interaction responses from message interactions.
   */
  component_type?: MessageComponentTypes.ChannelSelect;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the channel select */
  custom_id: string;
  /** Resolved entities from selected options */
  resolved: DiscordInteractionDataResolved;
  /** IDs of the selected channels */
  values: string[];
}

/** https://docs.discord.com/developers/components/reference#channel-select-channel-select-interaction-response-structure */
export type DiscordChannelSelectInteractionResponseFromModal = Require<Omit<DiscordChannelSelectInteractionResponse, 'component_type'>, 'type'>;
/** https://docs.discord.com/developers/components/reference#channel-select-channel-select-interaction-response-structure */
export type DiscordChannelSelectInteractionResponseFromMessageComponent = Require<
  Omit<DiscordChannelSelectInteractionResponse, 'type'>,
  'component_type'
>;

/** https://docs.discord.com/developers/components/reference#section-section-structure */
export interface DiscordSectionComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Section;

  /** One to three text components */
  components: DiscordTextDisplayComponent[];
  /** A thumbnail, a button or an overflow menu component, with a future possibility of adding more compatible components */
  accessory: DiscordButtonComponent | DiscordThumbnailComponent | DiscordOverflowMenuComponent;
}

/**
 * https://docs.discord.com/developers/components/reference#text-display-text-display-structure
 *
 * @remarks
 * The character count of all text display components in a message or modal may total up to 4000 characters.
 */
export interface DiscordTextDisplayComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.TextDisplay;

  /**
   * Text that will be displayed similar to a message
   *
   * @remarks
   * Maximum 4000 characters.
   */
  content: string;
}

/** https://docs.discord.com/developers/components/reference#text-display-text-display-interaction-response-structure */
export interface DiscordTextDisplayInteractionResponse {
  type: MessageComponentTypes.TextDisplay;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
}

export interface DiscordThumbnailComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Thumbnail;

  /** A url or attachment */
  media: DiscordUnfurledMediaItem;
  /**
   * Alt text for the media
   *
   * @remarks
   * Maximum 1024 characters.
   */
  description?: string | null;
  /**
   * Whether the thumbnail should be a spoiler (or blurred out).
   *
   * @default false
   */
  spoiler?: boolean;
  /**
   * A thumbnail size
   *
   * @default 0
   */
  size?: ThumbnailSizes;
}

/**
 * https://docs.discord.com/developers/components/reference#thumbnail-thumbnail-sizes
 *
 * @remarks
 * Thumbnails are square. Responsive sizes switch to a smaller size when the message has less room to display.
 */
export enum ThumbnailSizes {
  LargeResponsive,
  Large,
  MediumResponsive,
  Medium,
  Small,
}

/** https://docs.discord.com/developers/components/reference#media-gallery-media-gallery-structure */
export interface DiscordMediaGalleryComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.MediaGallery;

  /**
   * Media gallery items
   *
   * @remarks
   * Between 1-10 items.
   */
  items: DiscordMediaGalleryItem[];
}

/** https://docs.discord.com/developers/components/reference#media-gallery-media-gallery-item-structure */
export interface DiscordMediaGalleryItem {
  /** A url or attachment */
  media: DiscordUnfurledMediaItem;
  /**
   * Alt text for the media
   *
   * @remarks
   * Maximum 1024 characters.
   */
  description?: string | null;
  /**
   * Whether the media should be a spoiler (or blurred out).
   *
   * @default false
   */
  spoiler?: boolean;
}

/** https://docs.discord.com/developers/components/reference#file-file-structure */
export interface DiscordFileComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.File;

  /** This unfurled media item is unique in that it only supports attachment references using the attachment://<filename> syntax */
  file: DiscordUnfurledMediaItem;
  /**
   * Whether the media should be a spoiler (or blurred out).
   *
   * @default false
   */
  spoiler?: boolean;
  /** The name of the file. This field is ignored and provided by the API as part of the response */
  name?: string;
  /** The size of the file in bytes. This field is ignored and provided by the API as part of the response */
  size?: number;
}

/** https://docs.discord.com/developers/components/reference#separator-separator-structure */
export interface DiscordSeparatorComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Separator;

  /**
   * Whether a visual divider should be displayed in the component.
   *
   * @default true
   */
  divider?: boolean;
  /**
   * Size of separator padding — `1` for small padding, `2` for large padding.
   *
   * @default 1
   */
  spacing?: SeparatorSpacingSize;
}

/** https://docs.discord.com/developers/components/reference#separator-separator-structure, spacing description */
export enum SeparatorSpacingSize {
  Small = 1,
  Large = 2,
}

/** https://docs.discord.com/developers/components/reference#container-container-structure */
export interface DiscordContainerComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Container;

  /** Components of the type action row, text display, section, media gallery, separator, file, or collapsible */
  components: Array<
    | DiscordActionRow
    | DiscordTextDisplayComponent
    | DiscordSectionComponent
    | DiscordMediaGalleryComponent
    | DiscordSeparatorComponent
    | DiscordFileComponent
    | DiscordCollapsibleComponent
  >;
  /** Color for the accent on the container as RGB from 0x000000 to 0xFFFFFF */
  accent_color?: number | null;
  /**
   * Whether the container should be a spoiler (or blurred out).
   *
   * @default false
   */
  spoiler?: boolean;
}

/** https://docs.discord.com/developers/components/reference#collapsible-collapsible-structure */
export interface DiscordCollapsibleComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Collapsible;

  /**
   * Collapsible items
   *
   * @remarks
   * Between 1-10 items.
   */
  items: DiscordCollapsibleItem[];
}

/**
 * https://docs.discord.com/developers/components/reference#collapsible-collapsible-item-structure
 *
 * @remarks
 * The `label` and `description` are displayed as plain text and don't support markdown. Long labels are truncated to one line and descriptions to two lines.
 */
export interface DiscordCollapsibleItem {
  /**
   * Text displayed for the item
   *
   * @remarks
   * Between 1-100 characters.
   */
  label: string;
  /**
   * Text displayed below the label
   *
   * @remarks
   * Between 1-100 characters.
   */
  description?: string;
  /**
   * Whether the item is expanded when the message is first displayed
   *
   * @default false
   */
  expanded?: boolean;
  /**
   * Components shown when the item is expanded
   *
   * @remarks
   * At least 1 component.
   */
  components: (
    | DiscordActionRow
    | DiscordSectionComponent
    | DiscordTextDisplayComponent
    | DiscordMediaGalleryComponent
    | DiscordFileComponent
    | DiscordSeparatorComponent
  )[];
}

/** https://docs.discord.com/developers/components/reference#label-label-structure */
export interface DiscordLabelComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Label;

  /**
   * The label text
   *
   * @remarks
   * Maximum 45 characters.
   */
  label: string;
  /**
   * An optional description text for the label
   *
   * @remarks
   * Maximum 100 characters.
   */
  description?: string;
  /** The component within the label */
  component:
    | DiscordTextInputComponent
    | DiscordFileUploadComponent
    | DiscordRadioGroupComponent
    | DiscordCheckboxGroupComponent
    | DiscordCheckboxComponent
    | DiscordStringSelectComponent
    | DiscordUserSelectComponent
    | DiscordRoleSelectComponent
    | DiscordMentionableSelectComponent
    | DiscordChannelSelectComponent
    | DiscordFileUploadComponent
    | DiscordColorPickerComponent;
}

/** https://docs.discord.com/developers/components/reference#label-label-interaction-response-structure */
export interface DiscordLabelInteractionResponse {
  type: MessageComponentTypes.Label;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The component within the label */
  component:
    | DiscordTextInputInteractionResponse
    | DiscordStringSelectInteractionResponseFromModal
    | DiscordUserSelectInteractionResponseFromModal
    | DiscordRoleSelectInteractionResponseFromModal
    | DiscordMentionableSelectInteractionResponseFromModal
    | DiscordChannelSelectInteractionResponseFromModal
    | DiscordFileUploadInteractionResponse
    | DiscordRadioGroupInteractionResponse
    | DiscordCheckboxGroupInteractionResponse
    | DiscordCheckboxInteractionResponse
    | DiscordColorPickerInteractionResponse;
}

/** https://docs.discord.com/developers/components/reference#file-upload-file-upload-structure */
export interface DiscordFileUploadComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.FileUpload;

  /**
   * The custom id for the file upload
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * The minimum number of files that must be uploaded
   *
   * @remarks
   * Between 0-10.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  min_values?: number;
  /**
   * The maximum number of files that can be uploaded
   *
   * @remarks
   * Between 1-10.
   *
   * @default 1
   */
  max_values?: number;
  /**
   * Whether this component is required to be filled
   *
   * @default true
   */
  required?: boolean;
  /**
   * The accepted file types for the file upload
   *
   * @remarks
   * Maximum 10 file types.
   *
   * The supported values are `image`, `video`, `audio` or any dot prefixed extension (e.g. `.pdf`).
   *
   * Extensions are case-insensitive and are normalized to lowercase, so `.PDF` and `.pdf` are equivalent.
   *
   * Discord recommends using the provided file groups rather than listing extensions individually.
   * If you do list extensions individually, include `.jpg` for image uploads and both `.mp4` and `.mov` for video uploads,
   * as some mobile clients rely on those extensions.
   *
   * This feature only checks the file extension against the filename and does not inspect the file contents.
   * You are still responsible for validating the actual contents of the file.
   */
  file_types?: string[];
}

/** https://docs.discord.com/developers/components/reference#file-upload-file-upload-interaction-response-structure */
export interface DiscordFileUploadInteractionResponse {
  type: MessageComponentTypes.FileUpload;

  /** Unique identifier for the component */
  id: number;
  /** The custom id for the file upload */
  custom_id: string;
  /** IDs of the uploaded files found in the resolved data */
  values: string[];
}

/** https://docs.discord.com/developers/components/reference#radio-group-structure */
export interface DiscordRadioGroupComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.RadioGroup;
  /**
   * A dev-defined unique string for the component
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * List of options to show
   *
   * @remarks
   * Between 2-10.
   */
  options: DiscordRadioGroupOption[];
  /**
   * Whether a selection is required to submit the modal.
   *
   * @default true
   */
  required?: boolean;
}

/** https://docs.discord.com/developers/components/reference#radio-group-option-structure */
export interface DiscordRadioGroupOption {
  /**
   * The dev-defined value of the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  value: string;
  /**
   * The user-facing label of the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  label: string;
  /**
   * An optional description for the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  description?: string;
  /** Will render this option as already-selected by default. */
  default?: boolean;
}

/** https://docs.discord.com/developers/components/reference#radio-group-interaction-response-structure */
export interface DiscordRadioGroupInteractionResponse {
  type: MessageComponentTypes.RadioGroup;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the radio group */
  custom_id: string;
  /** The value of the selected option, or null if no option is selected */
  value?: string | null;
}

/** https://docs.discord.com/developers/components/reference#checkbox-group-structure */
export interface DiscordCheckboxGroupComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.CheckboxGroup;
  /**
   * A dev-defined unique string for the component
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * List of options to show
   *
   * @remarks
   * Between 1-10.
   */
  options: DiscordCheckboxGroupOption[];
  /**
   * Minimum number of items that must be chosen.
   *
   * @remarks
   * Between 0-10.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  min_values?: number;
  /**
   * Maximum number of items that can be chosen.
   *
   * @remarks
   * Between 1-10.
   *
   * @default the number of options
   */
  max_values?: number;
  /**
   * Whether selecting within the group is required.
   *
   * @default true
   */
  required?: boolean;
}

/** https://docs.discord.com/developers/components/reference#checkbox-group-option-structure */
export interface DiscordCheckboxGroupOption {
  /**
   * The dev-defined value of the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  value: string;
  /**
   * The user-facing label of the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  label: string;
  /**
   * An optional description for the option.
   *
   * @remarks
   * Maximum 100 characters.
   */
  description?: string;
  /** Will render this option as already-selected by default. */
  default?: boolean;
}

/** https://docs.discord.com/developers/components/reference#checkbox-group-interaction-response-structure */
export interface DiscordCheckboxGroupInteractionResponse {
  type: MessageComponentTypes.CheckboxGroup;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the checkbox group */
  custom_id: string;
  /** The values of the selected options, or an empty array if no options are selected */
  values: string[];
}

/** https://docs.discord.com/developers/components/reference#checkbox-structure */
export interface DiscordCheckboxComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.Checkbox;
  /**
   * A dev-defined unique string for the component
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /** Whether the checkbox is selected by default. */
  default?: boolean;
}

/** https://docs.discord.com/developers/components/reference#checkbox-interaction-response-structure */
export interface DiscordCheckboxInteractionResponse {
  type: MessageComponentTypes.Checkbox;
  /** 32 bit integer used as an optional identifier for component */
  id: number;
  /** The custom id for the checkbox */
  custom_id: string;
  /** The state of the checkbox (true if checked, false if unchecked) */
  value: boolean;
}

/** https://docs.discord.com/developers/components/reference#overflow-menu-overflow-menu-structure */
export interface DiscordOverflowMenuComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.OverflowMenu;

  /**
   * Overflow Menu Groups
   *
   * @remarks
   * Between 1-8 groups.
   *
   * Maximum 8 Menu Action Items across all groups.
   */
  groups: DiscordOverflowMenuGroup[];
}

/** https://docs.discord.com/developers/components/reference#overflow-menu-overflow-menu-group-structure */
export interface DiscordOverflowMenuGroup {
  /**
   * Header text displayed above the group
   *
   * @remarks
   * Between 1-80 characters.
   */
  label?: string;
  /**
   * Menu Action Items
   *
   * @remarks
   * Between 1-8 Menu Action Items.
   */
  components: DiscordMenuActionItemComponent[];
}

/** https://docs.discord.com/developers/components/reference#menu-action-item-menu-action-item-structure */
export interface DiscordMenuActionItemComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.MenuActionItem;

  /**
   * Developer-defined identifier for the item
   *
   * @remarks
   * Between 1-100 characters.
   *
   * Non-link items must have a `custom_id`. Items of style {@link MenuActionItemStyles.Link | Link} cannot have a `custom_id`.
   */
  custom_id?: string;
  /**
   * Text that appears on the item
   *
   * @remarks
   * Between 1-80 characters.
   */
  label: string;
  /**
   * A menu action item style
   *
   * @default 1
   */
  style?: MenuActionItemStyles;
  /**
   * Text that appears below the label
   *
   * @remarks
   * Between 1-100 characters.
   */
  description?: string;
  /**
   * URL for link-style items
   *
   * @remarks
   * Maximum 512 characters.
   *
   * Items of style {@link MenuActionItemStyles.Link | Link} must have a `url`. Non-link items cannot have a `url`.
   */
  url?: string;
  /** Partial emoji with `name`, `id`, and `animated` */
  emoji?: Partial<Pick<DiscordEmoji, 'id' | 'name' | 'animated'>>;
  /**
   * Whether the item is disabled
   *
   * @default false
   */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#menu-action-item-menu-action-item-styles */
export enum MenuActionItemStyles {
  /** A standard action */
  Default = 1,
  /** An action with irreversible consequences */
  Danger,
  /** Navigates to a URL */
  Link,
}

/** https://docs.discord.com/developers/components/reference#color-picker-color-picker-structure */
export interface DiscordColorPickerComponent extends DiscordBaseComponent {
  type: MessageComponentTypes.ColorPicker;

  /**
   * Developer-defined identifier for the input
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /**
   * Whether a color is required to submit the modal
   *
   * @default true
   */
  required?: boolean;
  /**
   * Color that is pre-selected when the modal opens
   *
   * @remarks
   * From `0x000000` (`0`) to `0xFFFFFF` (`16777215`).
   */
  default?: number;
}

/** https://docs.discord.com/developers/components/reference#color-picker-color-picker-interaction-response-structure */
export interface DiscordColorPickerInteractionResponse {
  type: MessageComponentTypes.ColorPicker;

  /** Unique identifier for the component */
  id: number;
  /**
   * Developer-defined identifier for the input
   *
   * @remarks
   * Between 1-100 characters.
   */
  custom_id: string;
  /** The selected color as an RGB integer, or `null` if `required` is `false` and no color is selected */
  value: number | null;
}

/** https://docs.discord.com/developers/components/reference#unfurled-media-item-unfurled-media-item-structure */
export interface DiscordUnfurledMediaItem {
  /** Supports arbitrary urls and attachment://<filename> references */
  url: string;
  /** The proxied url of the media item. This field is ignored and provided by the API as part of the response */
  proxy_url?: string;
  /** The height of the media item. This field is ignored and provided by the API as part of the response */
  height?: number | null;
  /** The width of the media item. This field is ignored and provided by the API as part of the response */
  width?: number | null;
  /** Thumbhash placeholder if image or video. This field is ignored and provided by the API as part of the response */
  placeholder?: string;
  /** Version of the placeholder (if image or video). This field is ignored and provided by the API as part of the response */
  placeholder_version?: number;
  /** The media type of the content. This field is ignored and provided by the API as part of the response */
  content_type?: string;
  /**
   * Unfurled media item flags combined as a bitfield
   *
   * @remarks
   * This field is ignored and provided by the API as part of the response.
   *
   * @see {@link DiscordUnfurledMediaItemFlags}
   */
  flags?: number;
  /** Results of Discord's content scanning, if the media item has been scanned */
  content_scan_metadata?: DiscordContentScanMetadata;
  /** The id of the uploaded attachment. Only present if the media was uploaded as an attachment. This field is ignored and provided by the API as part of the response */
  attachment_id?: string | null;
}

/** https://docs.discord.com/developers/components/reference#unfurled-media-item-unfurled-media-item-flags */
export enum DiscordUnfurledMediaItemFlags {
  /** This image is animated */
  IsAnimated = 1 << 0,
}

/** https://docs.discord.com/developers/components/reference#unfurled-media-item-content-scan-metadata-structure */
export interface DiscordContentScanMetadata {
  /**
   * Content scan metadata flags combined as a bitfield
   *
   * @see {@link DiscordContentScanMetadataFlags}
   */
  flags: number;
}

/** https://docs.discord.com/developers/components/reference#unfurled-media-item-content-scan-metadata-flags */
export enum DiscordContentScanMetadataFlags {
  /** This media was flagged as explicit by Discord's content scanning */
  IsExplicitContent = 1 << 0,
  /** This media was flagged as gore by Discord's content scanning */
  IsGoreContent = 1 << 1,
  /** This media was flagged as self-harm by Discord's content scanning */
  IsSelfHarmContent = 1 << 2,
}
