/** Types for: https://docs.discord.com/developers/components/reference */

import type { ChannelTypes } from '../discord/channel.js';
import type {
  ButtonStyles,
  DiscordMediaGalleryItem,
  DiscordUnfurledMediaItem,
  MenuActionItemStyles,
  MessageComponentTypes,
  SeparatorSpacingSize,
  TextStyles,
  ThumbnailSizes,
} from '../discord/components.js';
import type { BigString } from '../shared.js';

export type MessageComponents = MessageComponent[];
export type MessageComponent =
  | ActionRow
  | ButtonComponent
  | TextInputComponent
  | StringSelectComponent
  | ChannelSelectComponent
  | RoleSelectComponent
  | UserSelectComponent
  | MentionableSelectComponent
  | SectionComponent
  | TextDisplayComponent
  | ThumbnailComponent
  | MediaGalleryComponent
  | SeparatorComponent
  | ContainerComponent
  | FileComponent
  | LabelComponent
  | FileUploadComponent
  | RadioGroupComponent
  | CheckboxGroupComponent
  | CheckboxComponent
  | CollapsibleComponent
  | OverflowMenuComponent
  | MenuActionItemComponent
  | ColorPickerComponent;

/** https://docs.discord.com/developers/components/reference#anatomy-of-a-component */
export interface BaseComponent {
  /** The type of the component */
  type: MessageComponentTypes;
  /** 32 bit integer used as an optional identifier for component */
  id?: number;
}

/** https://docs.discord.com/developers/components/reference#action-row-action-row-structure */
export interface ActionRow extends BaseComponent {
  type: MessageComponentTypes.ActionRow;

  /**
   * The components in this row
   *
   * @remarks
   * Maximum 5 button and overflow menu components, a single select component or a single text input component.
   *
   * Using a {@link TextInputComponent} inside the Action Row is deprecated,
   * use a {@link LabelComponent} for modals.
   */
  components: (
    | ButtonComponent
    | OverflowMenuComponent
    | StringSelectComponent
    | UserSelectComponent
    | RoleSelectComponent
    | MentionableSelectComponent
    | ChannelSelectComponent
    | TextInputComponent
  )[];
}

/** https://docs.discord.com/developers/components/reference#button-button-structure */
export interface ButtonComponent extends BaseComponent {
  type: MessageComponentTypes.Button;

  /** For different styles/colors of the buttons */
  style: ButtonStyles;
  /**
   * For what the button says
   *
   * @remarks
   * Maximum 80 characters.
   */
  label?: string;
  /** Emoji object that includes fields of name, id, and animated supporting unicode and custom emojis. */
  emoji?: {
    /** Emoji id */
    id?: BigString;
    /** Emoji name */
    name?: string;
    /** Whether this emoji is animated */
    animated?: boolean;
  };
  /**
   * A dev-defined unique string sent on click.
   *
   * @remarks
   * Between 1-100 characters.
   *
   * Type 5 Link buttons can not have a custom_id.
   */
  customId?: string;
  /** Identifier for a purchasable SKU, only available when using premium-style buttons */
  skuId?: BigString;
  /**
   * optional url for link-style buttons that can navigate a user to the web.
   *
   * @remarks
   * Maximum 512 characters.
   *
   * Only {@link ButtonStyles.Link | Link} buttons can have a url.
   */
  url?: string;
  /** Whether or not this button is disabled */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#string-select-string-select-structure */
export interface StringSelectComponent extends BaseComponent {
  type: MessageComponentTypes.StringSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
  /**
   * The choices!
   *
   * @remarks
   * Maximum 25 items.
   */
  options: SelectOption[];
  /**
   * A custom placeholder text if nothing is selected.
   *
   * @remarks
   * Maximum 150 characters.
   */
  placeholder?: string;
  /**
   * The minimum number of items that must be selected.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  minValues?: number;
  /**
   * The maximum number of items that can be selected.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  maxValues?: number;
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
export interface SelectOption {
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
  emoji?: {
    /** Emoji id */
    id?: BigString;
    /** Emoji name */
    name?: string;
    /** Whether this emoji is animated */
    animated?: boolean;
  };
  /** Will render this option as already-selected by default. */
  default?: boolean;
}

/** https://docs.discord.com/developers/components/reference#text-input-text-input-structure */
export interface TextInputComponent extends BaseComponent {
  type: MessageComponentTypes.TextInput;

  /**
   * The customId of the InputText
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
  /** The style of the InputText */
  style: TextStyles;
  /**
   * The label of the InputText.
   *
   * @remarks
   * Maximum 45 characters.
   *
   * @deprecated Use the `label` and `description` from the {@link LabelComponent}
   */
  label?: string;
  /** The minimum length of the text the user has to provide */
  minLength?: number;
  /** The maximum length of the text the user has to provide */
  maxLength?: number;
  /**
   * Whether or not this input is required.
   *
   * @default true
   */
  required?: boolean;
  /** Pre-filled value for input text. */
  value?: string;
  /** The placeholder of the InputText */
  placeholder?: string;
}

/** https://docs.discord.com/developers/components/reference#user-select-user-select-structure */
export interface UserSelectComponent extends BaseComponent {
  type: MessageComponentTypes.UserSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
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
   * The number of default values must be in the range defined by `minValues` and `maxValues`.
   */
  defaultValues?: SelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be selected.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  minValues?: number;
  /**
   * The maximum number of items that can be selected.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  maxValues?: number;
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
export interface SelectMenuDefaultValue {
  /** ID of a user, role, or channel */
  id: BigString;
  /** Type of value that id represents. */
  type: 'user' | 'role' | 'channel';
}

/** https://docs.discord.com/developers/components/reference#role-select-role-select-structure */
export interface RoleSelectComponent extends BaseComponent {
  type: MessageComponentTypes.RoleSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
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
   * The number of default values must be in the range defined by `minValues` and `maxValues`.
   */
  defaultValues?: SelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be selected.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  minValues?: number;
  /**
   * The maximum number of items that can be selected.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  maxValues?: number;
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

/** https://docs.discord.com/developers/components/reference#mentionable-select-mentionable-select-structure */
export interface MentionableSelectComponent extends BaseComponent {
  type: MessageComponentTypes.MentionableSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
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
   * The number of default values must be in the range defined by `minValues` and `maxValues`.
   */
  defaultValues?: SelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be selected.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  minValues?: number;
  /**
   * The maximum number of items that can be selected.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  maxValues?: number;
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

/** https://docs.discord.com/developers/components/reference#channel-select-channel-select-structure */
export interface ChannelSelectComponent extends BaseComponent {
  type: MessageComponentTypes.ChannelSelect;

  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
  /** List of channel types to include in the options list */
  channelTypes?: ChannelTypes[];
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
   * The number of default values must be in the range defined by `minValues` and `maxValues`.
   */
  defaultValues?: SelectMenuDefaultValue[];
  /**
   * The minimum number of items that must be selected.
   *
   * @remarks
   * Between 0-25.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  minValues?: number;
  /**
   * The maximum number of items that can be selected.
   *
   * @remarks
   * Maximum 25.
   *
   * @default 1
   */
  maxValues?: number;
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

/** https://docs.discord.com/developers/components/reference#section-section-structure */
export interface SectionComponent extends BaseComponent {
  type: MessageComponentTypes.Section;

  /** One to three text components */
  components: TextDisplayComponent[];
  /** A thumbnail, a button or an overflow menu component, with a future possibility of adding more compatible components */
  accessory: ButtonComponent | ThumbnailComponent | OverflowMenuComponent;
}

/**
 * https://docs.discord.com/developers/components/reference#text-display-text-display-structure
 *
 * @remarks
 * The character count of all text display components in a message or modal may total up to 4000 characters.
 */
export interface TextDisplayComponent extends BaseComponent {
  type: MessageComponentTypes.TextDisplay;

  /**
   * Text that will be displayed similar to a message
   *
   * @remarks
   * Maximum 4000 characters.
   */
  content: string;
}

/** https://docs.discord.com/developers/components/reference#thumbnail */
export interface ThumbnailComponent extends BaseComponent {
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

/** https://docs.discord.com/developers/components/reference#media-gallery */
export interface MediaGalleryComponent extends BaseComponent {
  type: MessageComponentTypes.MediaGallery;

  /**
   * Media gallery items
   *
   * @remarks
   * Between 1-10 items.
   */
  items: DiscordMediaGalleryItem[];
}

/** https://docs.discord.com/developers/components/reference#file */
export interface FileComponent extends BaseComponent {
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

/** https://docs.discord.com/developers/components/reference#separator */
export interface SeparatorComponent extends BaseComponent {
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

/** https://docs.discord.com/developers/components/reference#container */
export interface ContainerComponent extends BaseComponent {
  type: MessageComponentTypes.Container;

  /** Components of the type action row, text display, section, media gallery, separator, file, or collapsible */
  components: Array<
    ActionRow | TextDisplayComponent | SectionComponent | MediaGalleryComponent | SeparatorComponent | FileComponent | CollapsibleComponent
  >;
  /** Color for the accent on the container as RGB from 0x000000 to 0xFFFFFF */
  accentColor?: number | null;
  /**
   * Whether the container should be a spoiler (or blurred out).
   *
   * @default false
   */
  spoiler?: boolean;
}

/** https://docs.discord.com/developers/components/reference#collapsible-collapsible-structure */
export interface CollapsibleComponent extends BaseComponent {
  type: MessageComponentTypes.Collapsible;

  /**
   * Collapsible items
   *
   * @remarks
   * Between 1-10 items.
   */
  items: DiscordenoCollapsibleItem[];
}

/**
 * https://docs.discord.com/developers/components/reference#collapsible-collapsible-item-structure
 *
 * @remarks
 * The `label` and `description` are displayed as plain text and don't support markdown. Long labels are truncated to one line and descriptions to two lines.
 */
export interface DiscordenoCollapsibleItem {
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
  components: (ActionRow | SectionComponent | TextDisplayComponent | MediaGalleryComponent | FileComponent | SeparatorComponent)[];
}

/** https://docs.discord.com/developers/components/reference#label-label-structure */
export interface LabelComponent extends BaseComponent {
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
    | TextInputComponent
    | StringSelectComponent
    | UserSelectComponent
    | RoleSelectComponent
    | MentionableSelectComponent
    | ChannelSelectComponent
    | FileUploadComponent
    | RadioGroupComponent
    | CheckboxGroupComponent
    | CheckboxComponent
    | ColorPickerComponent;
}

/** https://docs.discord.com/developers/components/reference#file-upload-file-upload-structure */
export interface FileUploadComponent extends BaseComponent {
  type: MessageComponentTypes.FileUpload;

  /**
   * The custom id for the file upload
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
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
  minValues?: number;
  /**
   * The maximum number of files that can be uploaded
   *
   * @remarks
   * Between 1-10.
   *
   * @default 1
   */
  maxValues?: number;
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
  fileTypes?: string[];
}

/** https://docs.discord.com/developers/components/reference#radio-group-structure */
export interface RadioGroupComponent extends BaseComponent {
  type: MessageComponentTypes.RadioGroup;
  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
  /**
   * List of options to show.
   *
   * @remarks
   * Between 2-10.
   */
  options: RadioGroupOption[];
  /**
   * Whether a selection is required to submit the modal.
   *
   * @default true
   */
  required?: boolean;
}

/** https://docs.discord.com/developers/components/reference#radio-group-option-structure */
export interface RadioGroupOption {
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

/** https://docs.discord.com/developers/components/reference#checkbox-group-structure */
export interface CheckboxGroupComponent extends BaseComponent {
  type: MessageComponentTypes.CheckboxGroup;
  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
  /**
   * List of options to show
   *
   * @remarks
   * Between 1-10.
   */
  options: CheckboxGroupOption[];
  /**
   * Minimum number of items that must be chosen
   *
   * @remarks
   * Between 0-10.
   *
   * Must be either omitted or at least `1` if `required` is omitted or `true`.
   *
   * @default 1
   */
  minValues?: number;
  /**
   * Maximum number of items that can be chosen
   *
   * @remarks
   * Between 1-10.
   *
   * @default the number of options
   */
  maxValues?: number;
  /**
   * Whether selecting within the group is required.
   *
   * @default true
   */
  required?: boolean;
}

/** https://docs.discord.com/developers/components/reference#checkbox-group-option-structure */
export interface CheckboxGroupOption {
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

/** https://docs.discord.com/developers/components/reference#checkbox-structure */
export interface CheckboxComponent extends BaseComponent {
  type: MessageComponentTypes.Checkbox;
  /**
   * A custom identifier for this component.
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
  /** Whether the checkbox is selected by default. */
  default?: boolean;
}

/** https://docs.discord.com/developers/components/reference#overflow-menu-overflow-menu-structure */
export interface OverflowMenuComponent extends BaseComponent {
  type: MessageComponentTypes.OverflowMenu;

  /**
   * Overflow Menu Groups
   *
   * @remarks
   * Between 1-8 groups.
   *
   * Maximum 8 Menu Action Items across all groups.
   */
  groups: DiscordenoOverflowMenuGroup[];
}

/** https://docs.discord.com/developers/components/reference#overflow-menu-overflow-menu-group-structure */
export interface DiscordenoOverflowMenuGroup {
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
  components: MenuActionItemComponent[];
}

/** https://docs.discord.com/developers/components/reference#menu-action-item-menu-action-item-structure */
export interface MenuActionItemComponent extends BaseComponent {
  type: MessageComponentTypes.MenuActionItem;

  /**
   * Developer-defined identifier for the item
   *
   * @remarks
   * Between 1-100 characters.
   *
   * Non-link items must have a `customId`. Items of style {@link MenuActionItemStyles.Link | Link} cannot have a `customId`.
   */
  customId?: string;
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
  emoji?: {
    /** Emoji id */
    id?: BigString;
    /** Emoji name */
    name?: string;
    /** Whether this emoji is animated */
    animated?: boolean;
  };
  /**
   * Whether the item is disabled
   *
   * @default false
   */
  disabled?: boolean;
}

/** https://docs.discord.com/developers/components/reference#color-picker-color-picker-structure */
export interface ColorPickerComponent extends BaseComponent {
  type: MessageComponentTypes.ColorPicker;

  /**
   * Developer-defined identifier for the input
   *
   * @remarks
   * Between 1-100 characters.
   */
  customId: string;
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
