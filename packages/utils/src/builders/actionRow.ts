import {
  type ActionRow,
  type ButtonComponent,
  type ChannelSelectComponent,
  type MentionableSelectComponent,
  MessageComponentTypes,
  type RoleSelectComponent,
  type StringSelectComponent,
  type UserSelectComponent,
} from '@discordeno/types';

/** A builder to help create an action row, which holds up to 5 buttons or a single select menu. */
export class ActionRowBuilder {
  readonly component: ActionRow = { type: MessageComponentTypes.ActionRow, components: [] };

  addButton(button: Omit<ButtonComponent, 'type'>): this {
    this.component.components.push({ ...button, type: MessageComponentTypes.Button });

    return this;
  }

  addStringSelect(select: Omit<StringSelectComponent, 'type'>): this {
    this.component.components.push({ ...select, type: MessageComponentTypes.StringSelect });

    return this;
  }

  addUserSelect(select: Omit<UserSelectComponent, 'type'>): this {
    this.component.components.push({ ...select, type: MessageComponentTypes.UserSelect });

    return this;
  }

  addRoleSelect(select: Omit<RoleSelectComponent, 'type'>): this {
    this.component.components.push({ ...select, type: MessageComponentTypes.RoleSelect });

    return this;
  }

  addMentionableSelect(select: Omit<MentionableSelectComponent, 'type'>): this {
    this.component.components.push({ ...select, type: MessageComponentTypes.MentionableSelect });

    return this;
  }

  addChannelSelect(select: Omit<ChannelSelectComponent, 'type'>): this {
    this.component.components.push({ ...select, type: MessageComponentTypes.ChannelSelect });

    return this;
  }
}
