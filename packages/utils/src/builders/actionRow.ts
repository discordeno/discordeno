import {
  type ActionRow,
  type ButtonComponent,
  type ChannelSelectComponent,
  type MentionableSelectComponent,
  MessageComponentTypes,
  type OverflowMenuComponent,
  type RoleSelectComponent,
  type StringSelectComponent,
  type UserSelectComponent,
} from '@discordeno/types';

/** A builder to help create an action row, which holds up to 5 buttons and overflow menus or a single select menu. */
export class ActionRowBuilder {
  #component: ActionRow = { type: MessageComponentTypes.ActionRow, components: [] };

  /**
   * Adds a button to the action row.
   *
   * @param button - The button data
   */
  addButton(button: Omit<ButtonComponent, 'type'>): this {
    this.#component.components.push({ ...button, type: MessageComponentTypes.Button });

    return this;
  }

  /**
   * Adds an overflow menu to the action row.
   *
   * @param overflowMenu - The overflow menu data
   */
  addOverflowMenu(overflowMenu: Omit<OverflowMenuComponent, 'type'>): this {
    this.#component.components.push({ ...overflowMenu, type: MessageComponentTypes.OverflowMenu });

    return this;
  }

  /**
   * Adds a string select menu to the action row.
   *
   * @param select - The select menu data
   */
  addStringSelect(select: Omit<StringSelectComponent, 'type'>): this {
    this.#component.components.push({ ...select, type: MessageComponentTypes.StringSelect });

    return this;
  }

  /**
   * Adds a user select menu to the action row.
   *
   * @param select - The select menu data
   */
  addUserSelect(select: Omit<UserSelectComponent, 'type'>): this {
    this.#component.components.push({ ...select, type: MessageComponentTypes.UserSelect });

    return this;
  }

  /**
   * Adds a role select menu to the action row.
   *
   * @param select - The select menu data
   */
  addRoleSelect(select: Omit<RoleSelectComponent, 'type'>): this {
    this.#component.components.push({ ...select, type: MessageComponentTypes.RoleSelect });

    return this;
  }

  /**
   * Adds a mentionable select menu to the action row.
   *
   * @param select - The select menu data
   */
  addMentionableSelect(select: Omit<MentionableSelectComponent, 'type'>): this {
    this.#component.components.push({ ...select, type: MessageComponentTypes.MentionableSelect });

    return this;
  }

  /**
   * Adds a channel select menu to the action row.
   *
   * @param select - The select menu data
   */
  addChannelSelect(select: Omit<ChannelSelectComponent, 'type'>): this {
    this.#component.components.push({ ...select, type: MessageComponentTypes.ChannelSelect });

    return this;
  }

  /**
   * Sets the identifier of the action row.
   *
   * @param id - Identifier, unique within the message
   */
  setId(id: number): this {
    this.#component.id = id;

    return this;
  }

  /** Returns the action row component. */
  build(): ActionRow {
    return this.#component;
  }
}
