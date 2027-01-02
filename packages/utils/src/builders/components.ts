import { ButtonStyles, type ContainerComponent, MenuActionItemStyles, type MessageComponent, MessageComponentTypes } from '@discordeno/types';
import { BaseComponentsBuilder } from './baseComponents.js';
import { ContainerBuilder } from './container.js';

/**
 * A builder to help create Discord Components V2 messages.
 *
 * The message must be sent with the `MessageFlags.IsComponentsV2` flag.
 *
 * @example
 * const components = new ComponentsBuilder().addContainer((container) =>
 *   container
 *     .setAccentColor('#5865f2')
 *     .addTextDisplay('# Title')
 *     .addSeparator()
 *     .addSection((section) => section.addTextDisplay('Text').setThumbnail('https://example.com/image.png')),
 * );
 */
export class ComponentsBuilder extends BaseComponentsBuilder {
  /**
   * Adds a container, which visually groups components.
   *
   * @param container - The container, or a callback to fill it
   */
  addContainer(container: ContainerComponent | ((container: ContainerBuilder) => void)): this {
    if (typeof container === 'function') {
      const builder = new ContainerBuilder();

      container(builder);

      return this.addContainer(builder.build());
    }

    this.push(container);

    return this;
  }

  /**
   * Validate the components against current known Discord limits to help prevent bad requests.
   *
   * @throws If a limit is exceeded, a required field is missing, or a `customId` or `id` is used more than once
   */
  validate(): this {
    // Nested components are appended while iterating, so every level gets checked
    const queue: MessageComponent[] = [...this];
    const customIds = new Set<string>();
    let totalCharacters = 0;

    for (let index = 0; index < queue.length; index++) {
      const component = queue[index];

      switch (component.type) {
        case MessageComponentTypes.Container:
          if (component.components.length === 0) throw new Error('A container can not be empty.');
          if ((component.accentColor ?? 0) > 0xffffff) throw new Error('A container accent color can not be higher than 0xffffff.');

          queue.push(...component.components);

          break;
        case MessageComponentTypes.Section:
          if (component.components.length < 1 || component.components.length > 3) {
            throw new Error('A section must have between 1 and 3 text displays.');
          }

          queue.push(...component.components, component.accessory);

          break;
        case MessageComponentTypes.ActionRow: {
          if (component.components.length === 0) throw new Error('An action row can not be empty.');

          const hasSelect = component.components.some(
            (child) => child.type !== MessageComponentTypes.Button && child.type !== MessageComponentTypes.OverflowMenu,
          );
          if (hasSelect && component.components.length > 1) {
            throw new Error('An action row with a select menu can not have any other component.');
          }
          if (component.components.length > 5) throw new Error('An action row can not have more than 5 buttons and overflow menus.');

          queue.push(...component.components);

          break;
        }
        case MessageComponentTypes.TextDisplay:
          if (component.content.length === 0) throw new Error('A text display can not be empty.');

          totalCharacters += component.content.length;

          break;
        case MessageComponentTypes.Thumbnail:
          if ((component.description?.length ?? 0) > 1024) throw new Error('A thumbnail description can not be longer than 1024 characters.');

          break;
        case MessageComponentTypes.MediaGallery:
          if (component.items.length < 1 || component.items.length > 10) {
            throw new Error('A media gallery must have between 1 and 10 items.');
          }
          if (component.items.some((item) => (item.description?.length ?? 0) > 1024)) {
            throw new Error('A media gallery description can not be longer than 1024 characters.');
          }

          break;
        case MessageComponentTypes.File:
          if (!component.file.url.startsWith('attachment://')) throw new Error('A file must use an attachment://<filename> url.');

          break;
        case MessageComponentTypes.Button:
          if ((component.label?.length ?? 0) > 80) throw new Error('A button label can not be longer than 80 characters.');
          if ((component.url?.length ?? 0) > 512) throw new Error('A button url can not be longer than 512 characters.');

          if (component.style === ButtonStyles.Link) {
            if (!component.url || component.customId !== undefined) throw new Error('A link button requires a url and no customId.');
          } else if (component.style === ButtonStyles.Premium) {
            if (!component.skuId || [component.customId, component.label, component.url, component.emoji].some((field) => field !== undefined)) {
              throw new Error('A premium button requires a skuId and no customId, label, url or emoji.');
            }
          } else if (!component.customId || component.url !== undefined || component.skuId !== undefined) {
            throw new Error('This button style requires a customId and no url or skuId.');
          }

          break;
        case MessageComponentTypes.StringSelect:
          if (component.options.length < 1 || component.options.length > 25) {
            throw new Error('A string select must have between 1 and 25 options.');
          }
          if (component.options.some(({ label, value }) => label.length === 0 || value.length === 0)) {
            throw new Error('The label and value of a string select option can not be empty.');
          }
          if (component.options.some(({ label, value, description }) => Math.max(label.length, value.length, description?.length ?? 0) > 100)) {
            throw new Error('The label, value and description of a string select option can not be longer than 100 characters.');
          }

          break;
        case MessageComponentTypes.Collapsible:
          if (component.items.length < 1 || component.items.length > 10) throw new Error('A collapsible must have between 1 and 10 items.');

          for (const { label, description, components } of component.items) {
            if (label.length < 1 || label.length > 100) throw new Error('A collapsible item label must have between 1 and 100 characters.');
            if (description !== undefined && (description.length < 1 || description.length > 100)) {
              throw new Error('A collapsible item description must have between 1 and 100 characters.');
            }
            if (components.length === 0) throw new Error('A collapsible item can not be empty.');

            queue.push(...components);
          }

          break;
        case MessageComponentTypes.OverflowMenu: {
          if (component.groups.length < 1 || component.groups.length > 8) throw new Error('An overflow menu must have between 1 and 8 groups.');
          if (component.groups.some((group) => group.components.length === 0)) throw new Error('An overflow menu group can not be empty.');
          if (component.groups.some(({ label }) => label !== undefined && (label.length < 1 || label.length > 80))) {
            throw new Error('An overflow menu group label must have between 1 and 80 characters.');
          }

          const menuItems = component.groups.flatMap((group) => group.components);
          if (menuItems.length > 8) throw new Error('An overflow menu can not have more than 8 menu action items across all groups.');

          queue.push(...menuItems);

          break;
        }
        case MessageComponentTypes.MenuActionItem:
          if (component.label.length < 1 || component.label.length > 80) {
            throw new Error('A menu action item label must have between 1 and 80 characters.');
          }
          if (component.description !== undefined && (component.description.length < 1 || component.description.length > 100)) {
            throw new Error('A menu action item description must have between 1 and 100 characters.');
          }
          if ((component.url?.length ?? 0) > 512) throw new Error('A menu action item url can not be longer than 512 characters.');

          if (component.style === MenuActionItemStyles.Link) {
            if (!component.url || component.customId !== undefined) throw new Error('A link menu action item requires a url and no customId.');
          } else if (!component.customId || component.url !== undefined) {
            throw new Error('This menu action item style requires a customId and no url.');
          }

          break;
      }

      if ('placeholder' in component && (component.placeholder?.length ?? 0) > 150) {
        throw new Error('A select menu placeholder can not be longer than 150 characters.');
      }
      if (('minValues' in component && (component.minValues ?? 0) > 25) || ('maxValues' in component && (component.maxValues ?? 0) > 25)) {
        throw new Error('The minValues and maxValues of a select menu can not be more than 25.');
      }
      if ('defaultValues' in component && (component.defaultValues?.length ?? 0) > (component.maxValues ?? 1)) {
        throw new Error('A select menu can not have more defaultValues than its maxValues, which defaults to 1.');
      }

      if ('customId' in component && component.customId !== undefined) {
        if (component.customId.length < 1 || component.customId.length > 100) {
          throw new Error('A customId must have between 1 and 100 characters.');
        }
        if (customIds.has(component.customId)) throw new Error(`Duplicated customId: ${component.customId}`);

        customIds.add(component.customId);
      }
    }

    const ids = queue.map((component) => component.id).filter((id) => id);
    if (new Set(ids).size !== ids.length) throw new Error('A component id can only be used once in a message.');
    if (queue.length > 40) throw new Error('A message can not have more than 40 components.');
    if (totalCharacters > 4000) throw new Error('Total character length of all text displays can not exceed 4000 characters.');

    return this;
  }
}
