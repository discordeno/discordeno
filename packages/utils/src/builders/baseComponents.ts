import {
  type ActionRow,
  type CollapsibleComponent,
  type ContainerComponent,
  type DiscordenoCollapsibleItem,
  type DiscordMediaGalleryItem,
  type FileComponent,
  type MediaGalleryComponent,
  type MessageComponent,
  MessageComponentTypes,
  type SectionComponent,
  type SeparatorComponent,
  type TextDisplayComponent,
} from '@discordeno/types';
import { ActionRowBuilder } from './actionRow.js';
import { SectionBuilder } from './section.js';

/** The base of the builders for a message and a container, with the components that both can hold. */
export class BaseComponentsBuilder<T extends MessageComponent = ContainerComponent> extends Array<ContainerComponent['components'][number] | T> {
  /**
   * Adds an action row.
   *
   * @param actionRow - The action row, or a callback to fill it
   */
  addActionRow(actionRow: ActionRow | ((actionRow: ActionRowBuilder) => void)): this {
    if (typeof actionRow === 'function') {
      const builder = new ActionRowBuilder();

      actionRow(builder);

      return this.addActionRow(builder.build());
    }

    this.push(actionRow);

    return this;
  }

  /**
   * Adds a collapsible.
   *
   * @param items - The items that can be expanded. Between 1-10 items.
   * @param options - Optional `id` of the collapsible
   */
  addCollapsible(items: DiscordenoCollapsibleItem[], options?: Pick<CollapsibleComponent, 'id'>): this {
    this.push({ ...options, type: MessageComponentTypes.Collapsible, items });

    return this;
  }

  /**
   * Adds a file.
   *
   * @param url - An `attachment://<filename>` reference to a file sent with the message
   * @param options - Optional `id` and `spoiler` of the file
   */
  addFile(url: string, options?: Pick<FileComponent, 'id' | 'spoiler'>): this {
    this.push({ ...options, type: MessageComponentTypes.File, file: { url } });

    return this;
  }

  /**
   * Adds a media gallery.
   *
   * @param items - The media items. Between 1-10 items.
   * @param options - Optional `id` of the media gallery
   */
  addMediaGallery(items: DiscordMediaGalleryItem[], options?: Pick<MediaGalleryComponent, 'id'>): this {
    this.push({ ...options, type: MessageComponentTypes.MediaGallery, items });

    return this;
  }

  /**
   * Adds a section.
   *
   * @param section - The section, or a callback to fill it
   */
  addSection(section: SectionComponent | ((section: SectionBuilder) => void)): this {
    if (typeof section === 'function') {
      const builder = new SectionBuilder();

      section(builder);

      return this.addSection(builder.build());
    }

    this.push(section);

    return this;
  }

  /**
   * Adds a separator.
   *
   * @param options - Optional `id`, `divider` and `spacing` of the separator
   */
  addSeparator(options?: Omit<SeparatorComponent, 'type'>): this {
    this.push({ ...options, type: MessageComponentTypes.Separator });

    return this;
  }

  /**
   * Adds a text display.
   *
   * @param content - Text, with markdown support
   * @param options - Optional `id` of the text display
   */
  addTextDisplay(content: string, options?: Pick<TextDisplayComponent, 'id'>): this {
    this.push({ ...options, type: MessageComponentTypes.TextDisplay, content });

    return this;
  }
}
