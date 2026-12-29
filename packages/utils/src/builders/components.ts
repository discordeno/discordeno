import {
  ButtonStyles,
  type DiscordMediaGalleryItem,
  type FileComponent,
  type MessageComponent,
  MessageComponentTypes,
  type SeparatorComponent,
} from '@discordeno/types';
import { ActionRowBuilder } from './actionRow.js';
import { ContainerBuilder } from './container.js';
import { SectionBuilder } from './section.js';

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
export class ComponentsBuilder extends Array<MessageComponent> {
  addActionRow(build: (actionRow: ActionRowBuilder) => void): this {
    const actionRow = new ActionRowBuilder();
    build(actionRow);
    this.push(actionRow.component);

    return this;
  }

  addContainer(build: (container: ContainerBuilder) => void): this {
    const container = new ContainerBuilder();
    build(container);
    this.push(container.component);

    return this;
  }

  /** @param url - An `attachment://<filename>` reference to a file sent with the message */
  addFile(url: string, options?: Pick<FileComponent, 'id' | 'spoiler'>): this {
    this.push({ ...options, type: MessageComponentTypes.File, file: { url } });

    return this;
  }

  addMediaGallery(items: DiscordMediaGalleryItem[]): this {
    this.push({ type: MessageComponentTypes.MediaGallery, items });

    return this;
  }

  addSection(build: (section: SectionBuilder) => void): this {
    const section = new SectionBuilder();
    build(section);
    this.push(section.build());

    return this;
  }

  addSeparator(options?: Omit<SeparatorComponent, 'type'>): this {
    this.push({ ...options, type: MessageComponentTypes.Separator });

    return this;
  }

  addTextDisplay(content: string): this {
    this.push({ type: MessageComponentTypes.TextDisplay, content });

    return this;
  }

  /** Validate the components against current known Discord limits to help prevent bad requests. */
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
          queue.push(...component.components);
          break;
        case MessageComponentTypes.Section:
          if (component.components.length < 1 || component.components.length > 3) {
            throw new Error('A section must have between 1 and 3 text displays.');
          }
          queue.push(...component.components, component.accessory);
          break;
        case MessageComponentTypes.ActionRow: {
          const buttons = component.components.filter((child) => child.type === MessageComponentTypes.Button).length;

          if (component.components.length === 0) throw new Error('An action row can not be empty.');
          if (buttons > 5) throw new Error('An action row can not have more than 5 buttons.');
          if (buttons !== component.components.length && component.components.length > 1) {
            throw new Error('An action row with a select menu can not have any other component.');
          }
          queue.push(...component.components);
          break;
        }
        case MessageComponentTypes.TextDisplay:
          if (component.content.length === 0) throw new Error('A text display can not be empty.');
          totalCharacters += component.content.length;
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

          if (component.style === ButtonStyles.Link) {
            if (!component.url || component.customId !== undefined) throw new Error('A link button requires a url and no customId.');
          } else if (component.style === ButtonStyles.Premium) {
            if (!component.skuId || component.customId !== undefined) throw new Error('A premium button requires a skuId and no customId.');
          } else if (!component.customId || component.url !== undefined) {
            throw new Error('This button style requires a customId and no url.');
          }
          break;
        case MessageComponentTypes.StringSelect:
          if (component.options.length < 1 || component.options.length > 25) {
            throw new Error('A string select must have between 1 and 25 options.');
          }
          break;
      }

      if ('customId' in component && component.customId !== undefined) {
        if (component.customId.length < 1 || component.customId.length > 100) {
          throw new Error('A customId must have between 1 and 100 characters.');
        }
        if (customIds.has(component.customId)) throw new Error(`Duplicated customId: ${component.customId}`);
        customIds.add(component.customId);
      }
    }

    if (queue.length > 40) throw new Error('A message can not have more than 40 components.');
    if (totalCharacters > 4000) throw new Error('Total character length of all text displays can not exceed 4000 characters.');

    return this;
  }
}
