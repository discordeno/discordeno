import { type ContainerComponent, MessageComponentTypes } from '@discordeno/types';
import { BaseComponentsBuilder } from './baseComponents.js';

/** A builder to help create a container, which visually groups components. */
export class ContainerBuilder extends BaseComponentsBuilder<never> {
  #options: Omit<ContainerComponent, 'type' | 'components'> = {};

  /**
   * Sets the color of the accent bar.
   *
   * @param color - The color, as a number, a hex color code or `random`
   */
  setAccentColor(color: number | string): this {
    if (typeof color === 'string') {
      if (color.toLowerCase() === 'random') {
        color = Math.floor(Math.random() * (0xffffff + 1));
      } else {
        const convertedValue = parseInt(color.replace('#', ''), 16);
        color = Number.isNaN(convertedValue) ? 0 : convertedValue;
      }
    }

    this.#options.accentColor = color;

    return this;
  }

  /**
   * Sets the identifier of the container.
   *
   * @param id - Identifier, unique within the message
   */
  setId(id: number): this {
    this.#options.id = id;

    return this;
  }

  /**
   * Marks the container as a spoiler.
   *
   * @param spoiler - Whether it should be blurred out. Defaults to `true`.
   */
  setSpoiler(spoiler: boolean = true): this {
    this.#options.spoiler = spoiler;

    return this;
  }

  /** Returns the container component. */
  build(): ContainerComponent {
    return { ...this.#options, type: MessageComponentTypes.Container, components: [...this] };
  }
}
