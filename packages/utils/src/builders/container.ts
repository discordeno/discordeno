import {
  type ContainerComponent,
  type DiscordMediaGalleryItem,
  type FileComponent,
  MessageComponentTypes,
  type SeparatorComponent,
} from '@discordeno/types';
import { ActionRowBuilder } from './actionRow.js';
import { SectionBuilder } from './section.js';

/** A builder to help create a container, which visually groups components. */
export class ContainerBuilder {
  readonly component: ContainerComponent = { type: MessageComponentTypes.Container, components: [] };

  addActionRow(build: (actionRow: ActionRowBuilder) => void): this {
    const actionRow = new ActionRowBuilder();
    build(actionRow);
    this.component.components.push(actionRow.component);

    return this;
  }

  /** @param url - An `attachment://<filename>` reference to a file sent with the message */
  addFile(url: string, options?: Pick<FileComponent, 'id' | 'spoiler'>): this {
    this.component.components.push({ ...options, type: MessageComponentTypes.File, file: { url } });

    return this;
  }

  addMediaGallery(items: DiscordMediaGalleryItem[]): this {
    this.component.components.push({ type: MessageComponentTypes.MediaGallery, items });

    return this;
  }

  addSection(build: (section: SectionBuilder) => void): this {
    const section = new SectionBuilder();
    build(section);
    this.component.components.push(section.build());

    return this;
  }

  addSeparator(options?: Omit<SeparatorComponent, 'type'>): this {
    this.component.components.push({ ...options, type: MessageComponentTypes.Separator });

    return this;
  }

  addTextDisplay(content: string): this {
    this.component.components.push({ type: MessageComponentTypes.TextDisplay, content });

    return this;
  }

  /** @param color - The color, as a number, a hex color code or `random` */
  setAccentColor(color: number | string): this {
    if (typeof color === 'string') {
      if (color.toLowerCase() === 'random') {
        color = Math.floor(Math.random() * (0xffffff + 1));
      } else {
        const convertedValue = parseInt(color.replace('#', ''), 16);
        color = Number.isNaN(convertedValue) ? 0 : convertedValue;
      }
    }

    this.component.accentColor = color;

    return this;
  }

  setSpoiler(spoiler: boolean = true): this {
    this.component.spoiler = spoiler;

    return this;
  }
}
