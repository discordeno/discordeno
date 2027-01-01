import {
  type BigString,
  type DiscordActionRow,
  type DiscordButtonComponent,
  type DiscordChannelSelectComponent,
  type DiscordChannelSelectInteractionResponseFromModal,
  type DiscordCheckboxComponent,
  type DiscordCheckboxGroupComponent,
  type DiscordCheckboxGroupInteractionResponse,
  type DiscordCheckboxInteractionResponse,
  type DiscordCollapsibleComponent,
  type DiscordCollapsibleItem,
  type DiscordColorPickerComponent,
  type DiscordColorPickerInteractionResponse,
  type DiscordContainerComponent,
  type DiscordFileComponent,
  type DiscordFileUploadComponent,
  type DiscordFileUploadInteractionResponse,
  type DiscordLabelComponent,
  type DiscordLabelInteractionResponse,
  type DiscordMediaGalleryComponent,
  type DiscordMediaGalleryItem,
  type DiscordMentionableSelectComponent,
  type DiscordMentionableSelectInteractionResponseFromModal,
  type DiscordMenuActionItemComponent,
  type DiscordMessageComponent,
  type DiscordMessageComponentFromModalInteractionResponse,
  type DiscordOverflowMenuComponent,
  type DiscordOverflowMenuGroup,
  type DiscordRadioGroupComponent,
  type DiscordRadioGroupInteractionResponse,
  type DiscordRoleSelectComponent,
  type DiscordRoleSelectInteractionResponseFromModal,
  type DiscordSectionComponent,
  type DiscordSeparatorComponent,
  type DiscordStringSelectComponent,
  type DiscordStringSelectInteractionResponseFromModal,
  type DiscordTextDisplayComponent,
  type DiscordTextDisplayInteractionResponse,
  type DiscordTextInputComponent,
  type DiscordTextInputInteractionResponse,
  type DiscordThumbnailComponent,
  type DiscordUnfurledMediaItem,
  type DiscordUserSelectComponent,
  type DiscordUserSelectInteractionResponseFromModal,
  MessageComponentTypes,
} from '@discordeno/types';
import type { Bot } from '../bot.js';
import type { DesiredPropertiesBehavior, SetupDesiredProps, TransformersDesiredProperties } from '../desiredProperties.js';
import { callCustomizer } from '../transformers.js';
import { ToggleBitfield } from './toggles/ToggleBitfield.js';
import type { CollapsibleItem, Component, MediaGalleryItem, OverflowMenuGroup, UnfurledMediaItem } from './types.js';

export function transformComponent(
  bot: Bot,
  payload: Partial<DiscordMessageComponent | DiscordMessageComponentFromModalInteractionResponse>,
  extra?: ComponentTransformerExtra & { partial?: boolean },
) {
  let component: SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  // There's nothing to do with a component without a type, as it means an issue on Discord, so we just throw an error
  if (!payload.type) {
    throw new Error(`[Discordeno] Received a component payload without a type in the component transformer.`);
  }

  // This switch is exhaustive, so we dont need the default case and TS does not error out for the un-initialized component variable
  switch (payload.type) {
    case MessageComponentTypes.ActionRow:
      component = transformActionRow(bot, payload, extra);
      break;
    case MessageComponentTypes.Button:
      component = transformButtonComponent(bot, payload);
      break;
    case MessageComponentTypes.Container:
      component = transformContainerComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.TextInput:
      component = transformInputTextComponent(bot, payload);
      break;
    case MessageComponentTypes.StringSelect:
      component = transformStringSelectMenuComponent(bot, payload);
      break;
    case MessageComponentTypes.UserSelect:
      component = transformUserSelectMenuComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.RoleSelect:
      component = transformRoleSelectMenuComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.MentionableSelect:
      component = transformMentionableSelectMenuComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.ChannelSelect:
      component = transformChannelSelectMenuComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.Section:
      component = transformSectionComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.Thumbnail:
      component = transformThumbnailComponent(bot, payload);
      break;
    case MessageComponentTypes.MediaGallery:
      component = transformMediaGalleryComponent(bot, payload);
      break;
    case MessageComponentTypes.File:
      component = transformFileComponent(bot, payload);
      break;
    case MessageComponentTypes.Separator:
      component = transformSeparatorComponent(bot, payload);
      break;
    case MessageComponentTypes.TextDisplay:
      component = transformTextDisplayComponent(bot, payload);
      break;
    case MessageComponentTypes.Label:
      component = transformLabelComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.FileUpload:
      component = transformFileUploadComponent(bot, payload);
      break;
    case MessageComponentTypes.RadioGroup:
      component = transformRadioGroupComponent(bot, payload);
      break;
    case MessageComponentTypes.CheckboxGroup:
      component = transformCheckboxGroupComponent(bot, payload);
      break;
    case MessageComponentTypes.Checkbox:
      component = transformCheckboxComponent(bot, payload);
      break;
    case MessageComponentTypes.Collapsible:
      component = transformCollapsibleComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.OverflowMenu:
      component = transformOverflowMenuComponent(bot, payload, extra);
      break;
    case MessageComponentTypes.MenuActionItem:
      component = transformMenuActionItemComponent(bot, payload);
      break;
    case MessageComponentTypes.ColorPicker:
      component = transformColorPickerComponent(bot, payload);
      break;
  }

  return callCustomizer('component', bot, payload, component, {
    partial: extra?.partial ?? false,
  });
}

export interface ComponentTransformerExtra {
  /**
   * Provide this parameter if you want the `resolved` data of a select menu to include the `members` and `roles` collections,
   * since Discord does not include a `guildId` in the payload of a component.
   */
  guildId?: BigString;
}

export function transformUnfurledMediaItem(bot: Bot, payload: Partial<DiscordUnfurledMediaItem>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.unfurledMediaItem;
  const mediaItem = {} as SetupDesiredProps<UnfurledMediaItem, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.url && payload.url) mediaItem.url = payload.url;
  if (props.proxyUrl && payload.proxy_url) mediaItem.proxyUrl = payload.proxy_url;
  if (props.height && payload.height) mediaItem.height = payload.height;
  if (props.width && payload.width) mediaItem.width = payload.width;
  if (props.placeholder && payload.placeholder) mediaItem.placeholder = payload.placeholder;
  if (props.placeholderVersion && payload.placeholder_version) mediaItem.placeholderVersion = payload.placeholder_version;
  if (props.contentType && payload.content_type) mediaItem.contentType = payload.content_type;
  if (props.flags && payload.flags) mediaItem.flags = new ToggleBitfield(payload.flags);
  if (props.contentScanMetadata && payload.content_scan_metadata) mediaItem.contentScanMetadata = payload.content_scan_metadata;
  if (props.attachmentId && payload.attachment_id) mediaItem.attachmentId = bot.transformers.snowflake(payload.attachment_id);

  return callCustomizer('unfurledMediaItem', bot, payload, mediaItem, {
    partial: extra?.partial ?? false,
  });
}

export function transformMediaGalleryItem(bot: Bot, payload: Partial<DiscordMediaGalleryItem>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.mediaGalleryItem;
  const galleryItem = {} as SetupDesiredProps<MediaGalleryItem, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.media && payload.media) galleryItem.media = bot.transformers.unfurledMediaItem(bot, payload.media);
  if (props.description && payload.description) galleryItem.description = payload.description;
  if (props.spoiler && payload.spoiler) galleryItem.spoiler = payload.spoiler;

  return callCustomizer('mediaGalleryItem', bot, payload, galleryItem, {
    partial: extra?.partial ?? false,
  });
}

export function transformCollapsibleItem(
  bot: Bot,
  payload: Partial<DiscordCollapsibleItem>,
  extra?: ComponentTransformerExtra & { partial?: boolean },
) {
  const props = bot.transformers.desiredProperties.collapsibleItem;
  const collapsibleItem = {} as SetupDesiredProps<CollapsibleItem, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.label && payload.label) collapsibleItem.label = payload.label;
  if (props.description && payload.description) collapsibleItem.description = payload.description;
  if (props.expanded && payload.expanded) collapsibleItem.expanded = payload.expanded;
  if (props.components && payload.components)
    collapsibleItem.components = payload.components.map((component) => bot.transformers.component(bot, component, { guildId: extra?.guildId }));

  return callCustomizer('collapsibleItem', bot, payload, collapsibleItem, {
    partial: extra?.partial ?? false,
  });
}

export function transformOverflowMenuGroup(
  bot: Bot,
  payload: Partial<DiscordOverflowMenuGroup>,
  extra?: ComponentTransformerExtra & { partial?: boolean },
) {
  const props = bot.transformers.desiredProperties.overflowMenuGroup;
  const group = {} as SetupDesiredProps<OverflowMenuGroup, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.label && payload.label) group.label = payload.label;
  if (props.components && payload.components)
    group.components = payload.components.map((component) => bot.transformers.component(bot, component, { guildId: extra?.guildId }));

  return callCustomizer('overflowMenuGroup', bot, payload, group, {
    partial: extra?.partial ?? false,
  });
}

function transformActionRow(bot: Bot, payload: Partial<DiscordActionRow>, extra?: ComponentTransformerExtra) {
  const props = bot.transformers.desiredProperties.component;
  const actionRow = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) actionRow.type = payload.type;
  if (props.id && payload.id) actionRow.id = payload.id;
  if (props.components && payload.components)
    actionRow.components = payload.components.map((component) => bot.transformers.component(bot, component, { guildId: extra?.guildId }));

  return actionRow;
}

function transformContainerComponent(bot: Bot, payload: Partial<DiscordContainerComponent>, extra?: ComponentTransformerExtra) {
  const props = bot.transformers.desiredProperties.component;
  const container = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) container.type = payload.type;
  if (props.id && payload.id) container.id = payload.id;
  if (props.accentColor && payload.accent_color !== undefined && payload.accent_color !== null) container.accentColor = payload.accent_color;
  if (props.spoiler && payload.spoiler) container.spoiler = payload.spoiler;
  if (props.components && payload.components)
    container.components = payload.components.map((component) => bot.transformers.component(bot, component, { guildId: extra?.guildId }));

  return container;
}

function transformButtonComponent(bot: Bot, payload: Partial<DiscordButtonComponent>) {
  const props = bot.transformers.desiredProperties.component;
  const button = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) button.type = payload.type;
  if (props.id && payload.id) button.id = payload.id;
  if (props.label && payload.label) button.label = payload.label;
  if (props.customId && payload.custom_id) button.customId = payload.custom_id;
  if (props.style && payload.style) button.style = payload.style;
  if (props.emoji && payload.emoji) button.emoji = bot.transformers.emoji(bot, payload.emoji, { partial: true });
  if (props.url && payload.url) button.url = payload.url;
  if (props.disabled && payload.disabled) button.disabled = payload.disabled;
  if (props.skuId && payload.sku_id) button.skuId = bot.transformers.snowflake(payload.sku_id);

  return button;
}

function transformInputTextComponent(bot: Bot, payload: Partial<DiscordTextInputComponent | DiscordTextInputInteractionResponse>) {
  const props = bot.transformers.desiredProperties.component;
  const input = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) input.type = payload.type;
  if (props.id && payload.id) input.id = payload.id;
  if (props.value && payload.value) input.value = payload.value;
  if (props.customId && payload.custom_id) input.customId = payload.custom_id;

  // We assume that if we find 'values' it is the interaction response
  if ('style' in payload) {
    if (props.style && payload.style) input.style = payload.style;
    if (props.required && payload.required !== undefined) input.required = payload.required;
    if (props.label && payload.label) input.label = payload.label;
    if (props.placeholder && payload.placeholder) input.placeholder = payload.placeholder;
    if (props.minLength && payload.min_length) input.minLength = payload.min_length;
    if (props.maxLength && payload.max_length) input.maxLength = payload.max_length;
  }

  return input;
}

function transformStringSelectMenuComponent(
  bot: Bot,
  payload: Partial<DiscordStringSelectComponent | DiscordStringSelectInteractionResponseFromModal>,
) {
  const props = bot.transformers.desiredProperties.component;
  const select = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) select.type = payload.type;
  if (props.id && payload.id) select.id = payload.id;
  if (props.customId && payload.custom_id) select.customId = payload.custom_id;

  // We assume that if we find 'values' it is the interaction response
  if ('values' in payload) {
    if (props.values && payload.values) select.values = payload.values;
  } else {
    const _payload = payload as Partial<DiscordStringSelectComponent>;

    if (props.placeholder && _payload.placeholder) select.placeholder = _payload.placeholder;
    if (props.minValues && _payload.min_values !== undefined) select.minValues = _payload.min_values;
    if (props.maxValues && _payload.max_values) select.maxValues = _payload.max_values;
    if (props.options && _payload.options)
      select.options = _payload.options.map((option) => ({
        label: option.label,
        value: option.value,
        description: option.description,
        emoji: option.emoji ? bot.transformers.emoji(bot, option.emoji, { partial: true }) : undefined,
        default: option.default,
      }));
    if (props.disabled && _payload.disabled) select.disabled = _payload.disabled;
  }

  return select;
}

function transformUserSelectMenuComponent(
  bot: Bot,
  payload: Partial<DiscordUserSelectComponent | DiscordUserSelectInteractionResponseFromModal>,
  extra?: ComponentTransformerExtra,
) {
  const props = bot.transformers.desiredProperties.component;
  const select = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) select.type = payload.type;
  if (props.id && payload.id) select.id = payload.id;
  if (props.customId && payload.custom_id) select.customId = payload.custom_id;

  // We assume that if we find 'values' it is the interaction response
  if ('values' in payload) {
    if (props.values && payload.values) select.values = payload.values;
    if (props.resolved && payload.resolved)
      select.resolved = bot.transformers.interactionDataResolved(bot, payload.resolved, { guildId: extra?.guildId });
  } else {
    const _payload = payload as Partial<DiscordUserSelectComponent>;

    if (props.placeholder && _payload.placeholder) select.placeholder = _payload.placeholder;
    if (props.minValues && _payload.min_values !== undefined) select.minValues = _payload.min_values;
    if (props.maxValues && _payload.max_values) select.maxValues = _payload.max_values;
    if (props.defaultValues && _payload.default_values)
      select.defaultValues = _payload.default_values.map((defaultValue) => ({
        id: bot.transformers.snowflake(defaultValue.id),
        type: defaultValue.type,
      }));
    if (props.disabled && _payload.disabled) select.disabled = _payload.disabled;
  }

  return select;
}

function transformRoleSelectMenuComponent(
  bot: Bot,
  payload: Partial<DiscordRoleSelectComponent | DiscordRoleSelectInteractionResponseFromModal>,
  extra?: ComponentTransformerExtra,
) {
  const props = bot.transformers.desiredProperties.component;
  const select = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) select.type = payload.type;
  if (props.id && payload.id) select.id = payload.id;
  if (props.customId && payload.custom_id) select.customId = payload.custom_id;

  // We assume that if we find 'values' it is the interaction response
  if ('values' in payload) {
    if (props.values && payload.values) select.values = payload.values;
    if (props.resolved && payload.resolved)
      select.resolved = bot.transformers.interactionDataResolved(bot, payload.resolved, { guildId: extra?.guildId });
  } else {
    const _payload = payload as Partial<DiscordRoleSelectComponent>;

    if (props.placeholder && _payload.placeholder) select.placeholder = _payload.placeholder;
    if (props.minValues && _payload.min_values !== undefined) select.minValues = _payload.min_values;
    if (props.maxValues && _payload.max_values) select.maxValues = _payload.max_values;
    if (props.defaultValues && _payload.default_values)
      select.defaultValues = _payload.default_values.map((defaultValue) => ({
        id: bot.transformers.snowflake(defaultValue.id),
        type: defaultValue.type,
      }));
    if (props.disabled && _payload.disabled) select.disabled = _payload.disabled;
  }

  return select;
}

function transformMentionableSelectMenuComponent(
  bot: Bot,
  payload: Partial<DiscordMentionableSelectComponent | DiscordMentionableSelectInteractionResponseFromModal>,
  extra?: ComponentTransformerExtra,
) {
  const props = bot.transformers.desiredProperties.component;
  const select = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) select.type = payload.type;
  if (props.id && payload.id) select.id = payload.id;
  if (props.customId && payload.custom_id) select.customId = payload.custom_id;

  // We assume that if we find 'values' it is the interaction response
  if ('values' in payload) {
    if (props.values && payload.values) select.values = payload.values;
    if (props.resolved && payload.resolved)
      select.resolved = bot.transformers.interactionDataResolved(bot, payload.resolved, { guildId: extra?.guildId });
  } else {
    const _payload = payload as Partial<DiscordMentionableSelectComponent>;

    if (props.placeholder && _payload.placeholder) select.placeholder = _payload.placeholder;
    if (props.minValues && _payload.min_values !== undefined) select.minValues = _payload.min_values;
    if (props.maxValues && _payload.max_values) select.maxValues = _payload.max_values;
    if (props.defaultValues && _payload.default_values)
      select.defaultValues = _payload.default_values.map((defaultValue) => ({
        id: bot.transformers.snowflake(defaultValue.id),
        type: defaultValue.type,
      }));
    if (props.disabled && _payload.disabled) select.disabled = _payload.disabled;
  }

  return select;
}

function transformChannelSelectMenuComponent(
  bot: Bot,
  payload: Partial<DiscordChannelSelectComponent | DiscordChannelSelectInteractionResponseFromModal>,
  extra?: ComponentTransformerExtra,
) {
  const props = bot.transformers.desiredProperties.component;
  const select = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) select.type = payload.type;
  if (props.id && payload.id) select.id = payload.id;
  if (props.customId && payload.custom_id) select.customId = payload.custom_id;

  // We assume that if we find 'values' it is the interaction response
  if ('values' in payload) {
    if (props.values && payload.values) select.values = payload.values;
    if (props.resolved && payload.resolved)
      select.resolved = bot.transformers.interactionDataResolved(bot, payload.resolved, { guildId: extra?.guildId });
  } else {
    const _payload = payload as Partial<DiscordChannelSelectComponent>;

    if (props.placeholder && _payload.placeholder) select.placeholder = _payload.placeholder;
    if (props.minValues && _payload.min_values !== undefined) select.minValues = _payload.min_values;
    if (props.maxValues && _payload.max_values) select.maxValues = _payload.max_values;
    if (props.defaultValues && _payload.default_values)
      select.defaultValues = _payload.default_values.map((defaultValue) => ({
        id: bot.transformers.snowflake(defaultValue.id),
        type: defaultValue.type,
      }));
    if (props.channelTypes && _payload.channel_types) select.channelTypes = _payload.channel_types;
    if (props.disabled && _payload.disabled) select.disabled = _payload.disabled;
  }

  return select;
}

function transformSectionComponent(bot: Bot, payload: Partial<DiscordSectionComponent>, extra?: ComponentTransformerExtra) {
  const props = bot.transformers.desiredProperties.component;
  const section = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) section.type = payload.type;
  if (props.id && payload.id) section.id = payload.id;
  if (props.components && payload.components)
    section.components = payload.components.map((component) => bot.transformers.component(bot, component, { guildId: extra?.guildId }));
  if (props.accessory && payload.accessory) section.accessory = bot.transformers.component(bot, payload.accessory, { guildId: extra?.guildId });

  return section;
}

function transformThumbnailComponent(bot: Bot, payload: Partial<DiscordThumbnailComponent>) {
  const props = bot.transformers.desiredProperties.component;
  const thumbnail = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) thumbnail.type = payload.type;
  if (props.id && payload.id) thumbnail.id = payload.id;
  if (props.media && payload.media) thumbnail.media = bot.transformers.unfurledMediaItem(bot, payload.media);
  if (props.description && payload.description) thumbnail.description = payload.description;
  if (props.spoiler && payload.spoiler) thumbnail.spoiler = payload.spoiler;
  if (props.size && payload.size !== undefined) thumbnail.size = payload.size;

  return thumbnail;
}

function transformMediaGalleryComponent(bot: Bot, payload: Partial<DiscordMediaGalleryComponent>) {
  const props = bot.transformers.desiredProperties.component;
  const mediaGallery = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) mediaGallery.type = payload.type;
  if (props.id && payload.id) mediaGallery.id = payload.id;
  if (props.items && payload.items) mediaGallery.items = payload.items.map((item) => bot.transformers.mediaGalleryItem(bot, item));

  return mediaGallery;
}

function transformFileComponent(bot: Bot, payload: Partial<DiscordFileComponent>) {
  const props = bot.transformers.desiredProperties.component;
  const file = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) file.type = payload.type;
  if (props.id && payload.id) file.id = payload.id;
  if (props.file && payload.file) file.file = bot.transformers.unfurledMediaItem(bot, payload.file);
  if (props.spoiler && payload.spoiler) file.spoiler = payload.spoiler;
  if (props.name && payload.name) file.name = payload.name;
  if (props.size && payload.size !== undefined) file.size = payload.size;

  return file;
}

function transformTextDisplayComponent(bot: Bot, payload: Partial<DiscordTextDisplayComponent | DiscordTextDisplayInteractionResponse>) {
  const props = bot.transformers.desiredProperties.component;
  const textDisplay = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) textDisplay.type = payload.type;
  if (props.id && payload.id) textDisplay.id = payload.id;
  // We assume that if we find 'content' it is the component
  if ('content' in payload) {
    if (props.content && payload.content) textDisplay.content = payload.content;
  }

  return textDisplay;
}

function transformSeparatorComponent(bot: Bot, payload: Partial<DiscordSeparatorComponent>) {
  const props = bot.transformers.desiredProperties.component;
  const separator = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) separator.type = payload.type;
  if (props.id && payload.id) separator.id = payload.id;
  if (props.divider && payload.divider !== undefined) separator.divider = payload.divider;
  if (props.spacing && payload.spacing) separator.spacing = payload.spacing;

  return separator;
}

function transformLabelComponent(
  bot: Bot,
  payload: Partial<DiscordLabelComponent | DiscordLabelInteractionResponse>,
  extra?: ComponentTransformerExtra,
) {
  const props = bot.transformers.desiredProperties.component;
  const label = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) label.type = payload.type;
  if (props.id && payload.id) label.id = payload.id;
  // We assume that if we find 'label' it is the component
  if ('label' in payload) {
    if (props.label && payload.label) label.label = payload.label;
    if (props.description && payload.description) label.description = payload.description;
  }
  if (props.component && payload.component) label.component = bot.transformers.component(bot, payload.component, { guildId: extra?.guildId });

  return label;
}

function transformFileUploadComponent(bot: Bot, payload: Partial<DiscordFileUploadComponent | DiscordFileUploadInteractionResponse>) {
  const props = bot.transformers.desiredProperties.component;
  const fileUpload = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) fileUpload.type = payload.type;
  if (props.id && payload.id) fileUpload.id = payload.id;
  if (props.customId && payload.custom_id) fileUpload.customId = payload.custom_id;

  // We assume that if we find 'values' it is the interaction response
  if ('values' in payload) {
    if (props.values && payload.values) fileUpload.values = payload.values;
  } else {
    const _payload = payload as Partial<DiscordFileUploadComponent>;

    if (props.minValues && _payload.min_values !== undefined) fileUpload.minValues = _payload.min_values;
    if (props.maxValues && _payload.max_values) fileUpload.maxValues = _payload.max_values;
    if (props.required && _payload.required !== undefined) fileUpload.required = _payload.required;
    if (props.fileTypes && _payload.file_types) fileUpload.fileTypes = _payload.file_types;
  }

  return fileUpload;
}

function transformRadioGroupComponent(bot: Bot, payload: Partial<DiscordRadioGroupComponent | DiscordRadioGroupInteractionResponse>) {
  const props = bot.transformers.desiredProperties.component;
  const radioGroup = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) radioGroup.type = payload.type;
  if (props.id && payload.id) radioGroup.id = payload.id;
  if (props.customId && payload.custom_id) radioGroup.customId = payload.custom_id;

  // We assume that if we find 'options' it is the component
  if ('options' in payload) {
    if (props.options && payload.options) radioGroup.options = payload.options;
    if (props.required && payload.required !== undefined) radioGroup.required = payload.required;
  } else {
    const _payload = payload as Partial<DiscordRadioGroupInteractionResponse>;

    if (props.value && _payload.value) radioGroup.value = _payload.value;
  }

  return radioGroup;
}

function transformCheckboxGroupComponent(bot: Bot, payload: Partial<DiscordCheckboxGroupComponent | DiscordCheckboxGroupInteractionResponse>) {
  const props = bot.transformers.desiredProperties.component;
  const checkboxGroup = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) checkboxGroup.type = payload.type;
  if (props.id && payload.id) checkboxGroup.id = payload.id;
  if (props.customId && payload.custom_id) checkboxGroup.customId = payload.custom_id;

  // We assume that if we find 'options' it is the component
  if ('options' in payload) {
    if (props.options && payload.options) checkboxGroup.options = payload.options;
    if (props.minValues && payload.min_values !== undefined) checkboxGroup.minValues = payload.min_values;
    if (props.maxValues && payload.max_values) checkboxGroup.maxValues = payload.max_values;
    if (props.required && payload.required !== undefined) checkboxGroup.required = payload.required;
  } else {
    const _payload = payload as Partial<DiscordCheckboxGroupInteractionResponse>;

    if (props.values && _payload.values) checkboxGroup.values = _payload.values;
  }

  return checkboxGroup;
}

function transformCheckboxComponent(bot: Bot, payload: Partial<DiscordCheckboxComponent | DiscordCheckboxInteractionResponse>) {
  const props = bot.transformers.desiredProperties.component;
  const checkbox = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) checkbox.type = payload.type;
  if (props.id && payload.id) checkbox.id = payload.id;
  if (props.customId && payload.custom_id) checkbox.customId = payload.custom_id;

  if (props.value && 'value' in payload && payload.value) checkbox.value = payload.value;
  if (props.default && 'default' in payload && payload.default) checkbox.default = payload.default;

  return checkbox;
}

function transformCollapsibleComponent(bot: Bot, payload: Partial<DiscordCollapsibleComponent>, extra?: ComponentTransformerExtra) {
  const props = bot.transformers.desiredProperties.component;
  const collapsible = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) collapsible.type = payload.type;
  if (props.id && payload.id) collapsible.id = payload.id;
  if (props.items && payload.items)
    collapsible.items = payload.items.map((item) => bot.transformers.collapsibleItem(bot, item, { guildId: extra?.guildId }));

  return collapsible;
}

function transformOverflowMenuComponent(bot: Bot, payload: Partial<DiscordOverflowMenuComponent>, extra?: ComponentTransformerExtra) {
  const props = bot.transformers.desiredProperties.component;
  const overflowMenu = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) overflowMenu.type = payload.type;
  if (props.id && payload.id) overflowMenu.id = payload.id;
  if (props.groups && payload.groups)
    overflowMenu.groups = payload.groups.map((group) => bot.transformers.overflowMenuGroup(bot, group, { guildId: extra?.guildId }));

  return overflowMenu;
}

function transformMenuActionItemComponent(bot: Bot, payload: Partial<DiscordMenuActionItemComponent>) {
  const props = bot.transformers.desiredProperties.component;
  const menuActionItem = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) menuActionItem.type = payload.type;
  if (props.id && payload.id) menuActionItem.id = payload.id;
  if (props.customId && payload.custom_id) menuActionItem.customId = payload.custom_id;
  if (props.label && payload.label) menuActionItem.label = payload.label;
  if (props.style && payload.style) menuActionItem.style = payload.style;
  if (props.description && payload.description) menuActionItem.description = payload.description;
  if (props.url && payload.url) menuActionItem.url = payload.url;
  if (props.emoji && payload.emoji) menuActionItem.emoji = bot.transformers.emoji(bot, payload.emoji, { partial: true });
  if (props.disabled && payload.disabled) menuActionItem.disabled = payload.disabled;

  return menuActionItem;
}

function transformColorPickerComponent(bot: Bot, payload: Partial<DiscordColorPickerComponent | DiscordColorPickerInteractionResponse>) {
  const props = bot.transformers.desiredProperties.component;
  const colorPicker = {} as SetupDesiredProps<Component, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.type && payload.type) colorPicker.type = payload.type;
  if (props.id && payload.id) colorPicker.id = payload.id;
  if (props.customId && payload.custom_id) colorPicker.customId = payload.custom_id;

  // We assume that if we find 'value' it is the interaction response
  if ('value' in payload) {
    if (props.value && payload.value !== undefined && payload.value !== null) colorPicker.value = payload.value;
  } else {
    const _payload = payload as Partial<DiscordColorPickerComponent>;

    if (props.required && _payload.required !== undefined) colorPicker.required = _payload.required;
    if (props.default && _payload.default !== undefined) colorPicker.default = _payload.default;
  }

  return colorPicker;
}
