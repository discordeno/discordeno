import {
  type ButtonComponent,
  MessageComponentTypes,
  type OverflowMenuComponent,
  type SectionComponent,
  type TextDisplayComponent,
  type ThumbnailComponent,
} from '@discordeno/types';

/** A builder to help create a section: 1 to 3 text displays next to a button, thumbnail or overflow menu. */
export class SectionBuilder {
  #component: Omit<SectionComponent, 'accessory'> = { type: MessageComponentTypes.Section, components: [] };
  #accessory?: SectionComponent['accessory'];

  /**
   * Adds a text display to the section.
   *
   * @param content - Text, with markdown support
   * @param options - Optional `id` of the text display
   */
  addTextDisplay(content: string, options?: Pick<TextDisplayComponent, 'id'>): this {
    this.#component.components.push({ ...options, type: MessageComponentTypes.TextDisplay, content });

    return this;
  }

  /**
   * Use a button as the accessory. Replaces any previous accessory.
   *
   * @param button - The button data
   */
  setButton(button: Omit<ButtonComponent, 'type'>): this {
    this.#accessory = { ...button, type: MessageComponentTypes.Button };

    return this;
  }

  /**
   * Sets the identifier of the section.
   *
   * @param id - Identifier, unique within the message
   */
  setId(id: number): this {
    this.#component.id = id;

    return this;
  }

  /**
   * Use an overflow menu as the accessory. Replaces any previous accessory.
   *
   * @param overflowMenu - The overflow menu data
   */
  setOverflowMenu(overflowMenu: Omit<OverflowMenuComponent, 'type'>): this {
    this.#accessory = { ...overflowMenu, type: MessageComponentTypes.OverflowMenu };

    return this;
  }

  /**
   * Use a thumbnail as the accessory. Replaces any previous accessory.
   *
   * @param url - URL of the image, or an `attachment://<filename>` reference
   * @param options - Optional data such as `description`, `spoiler` and `size`
   */
  setThumbnail(url: string, options?: Omit<ThumbnailComponent, 'type' | 'media'>): this {
    this.#accessory = { ...options, type: MessageComponentTypes.Thumbnail, media: { url } };

    return this;
  }

  /**
   * Returns the section component.
   *
   * @throws If no accessory was set, as Discord requires one
   */
  build(): SectionComponent {
    if (!this.#accessory) {
      throw new Error('A section requires an accessory. Use setButton(), setOverflowMenu() or setThumbnail().');
    }

    return { ...this.#component, accessory: this.#accessory };
  }
}
