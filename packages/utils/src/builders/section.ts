import {
  type ButtonComponent,
  MessageComponentTypes,
  type SectionComponent,
  type TextDisplayComponent,
  type ThumbnailComponent,
} from '@discordeno/types';

/** A builder to help create a section: 1 to 3 text displays next to a button or thumbnail. */
export class SectionBuilder {
  #components: TextDisplayComponent[] = [];
  #accessory?: ButtonComponent | ThumbnailComponent;

  addTextDisplay(content: string): this {
    this.#components.push({ type: MessageComponentTypes.TextDisplay, content });

    return this;
  }

  /** Use a button as the accessory. Replaces any previous accessory. */
  setButton(button: Omit<ButtonComponent, 'type'>): this {
    this.#accessory = { ...button, type: MessageComponentTypes.Button };

    return this;
  }

  /** Use a thumbnail as the accessory. Replaces any previous accessory. */
  setThumbnail(url: string, options?: Omit<ThumbnailComponent, 'type' | 'media'>): this {
    this.#accessory = { ...options, type: MessageComponentTypes.Thumbnail, media: { url } };

    return this;
  }

  /** Returns the section component. Throws if no accessory was set, as Discord requires one. */
  build(): SectionComponent {
    if (!this.#accessory) {
      throw new Error('A section requires an accessory. Use setButton() or setThumbnail().');
    }

    return { type: MessageComponentTypes.Section, components: this.#components, accessory: this.#accessory };
  }
}
