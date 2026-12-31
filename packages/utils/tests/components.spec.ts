import { ButtonStyles, type CreateMessageOptions, type ExecuteWebhook, type InteractionCallbackData, MessageComponentTypes } from '@discordeno/types';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { ComponentsBuilder, createComponents } from '../src/builders.js';

const button = { style: ButtonStyles.Primary, customId: 'buy', label: 'Buy' };

describe('builders/components.ts', () => {
  it('should build a container with nested components', () => {
    const components = createComponents().addContainer((container) =>
      container
        .setAccentColor('#5865f2')
        .addTextDisplay('# Shop')
        .addSeparator()
        .addSection((section) => section.addTextDisplay('VIP').setThumbnail('https://example.com/vip.png'))
        .addActionRow((row) => row.addButton(button)),
    );

    expect(components.validate()).to.eql([
      {
        type: MessageComponentTypes.Container,
        accentColor: 0x5865f2,
        components: [
          { type: MessageComponentTypes.TextDisplay, content: '# Shop' },
          { type: MessageComponentTypes.Separator },
          {
            type: MessageComponentTypes.Section,
            components: [{ type: MessageComponentTypes.TextDisplay, content: 'VIP' }],
            accessory: { type: MessageComponentTypes.Thumbnail, media: { url: 'https://example.com/vip.png' } },
          },
          { type: MessageComponentTypes.ActionRow, components: [{ type: MessageComponentTypes.Button, ...button }] },
        ],
      },
    ]);
  });

  it('should be assignable to the message, interaction and webhook options', () => {
    const components = new ComponentsBuilder().addTextDisplay('Hello');
    const message: CreateMessageOptions = { components };
    const interaction: InteractionCallbackData = { components };
    const webhook: ExecuteWebhook = { components };

    expect([message.components, interaction.components, webhook.components]).to.have.lengthOf(3);
  });

  it('should throw on a section without accessory', () => {
    expect(() => new ComponentsBuilder().addSection((section) => section.addTextDisplay('a'))).to.throw('accessory');
  });

  it('should count nested components towards the limit of 40', () => {
    const components = new ComponentsBuilder().addContainer((container) => {
      for (let i = 0; i < 39; i++) container.addSeparator();
    });

    expect(() => components.validate()).to.not.throw();
    expect(() => components.addSeparator().validate()).to.throw('40 components');

    const separators = Array(40).fill({ type: MessageComponentTypes.Separator });

    expect(() => new ComponentsBuilder().addCollapsible([{ label: 'a', components: separators }]).validate()).to.throw('40 components');
  });

  it('should limit the total text length', () => {
    const components = new ComponentsBuilder().addTextDisplay('a'.repeat(4000));

    expect(() => components.validate()).to.not.throw();
    expect(() => components.addTextDisplay('a').validate()).to.throw('4000');
  });

  it('should validate action rows, buttons and custom ids', () => {
    expect(() => new ComponentsBuilder().addActionRow(() => {}).validate()).to.throw('empty');
    expect(() => new ComponentsBuilder().addActionRow((row) => row.addButton(button).addUserSelect({ customId: 'user' })).validate()).to.throw(
      'select menu',
    );
    expect(() => new ComponentsBuilder().addActionRow((row) => row.addButton(button).addButton(button)).validate()).to.throw('Duplicated');
    expect(() => new ComponentsBuilder().addActionRow((row) => row.addButton({ style: ButtonStyles.Link })).validate()).to.throw('url');

    const overflowMenu = { groups: [{ components: [{ type: MessageComponentTypes.MenuActionItem as const, customId: 'edit', label: 'Edit' }] }] };
    const components = new ComponentsBuilder().addActionRow((row) => row.addButton(button).addOverflowMenu(overflowMenu));

    expect(() => components.validate()).to.not.throw();
    expect(() => components.addActionRow((row) => row.addOverflowMenu(overflowMenu)).validate()).to.throw('Duplicated');
  });

  it('should validate media galleries and files', () => {
    expect(() => new ComponentsBuilder().addMediaGallery([]).validate()).to.throw('between 1 and 10');
    expect(() => new ComponentsBuilder().addFile('https://example.com/a.txt').validate()).to.throw('attachment://');
    expect(() => new ComponentsBuilder().addFile('attachment://a.txt').validate()).to.not.throw();
  });
});
