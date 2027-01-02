import {
  ButtonStyles,
  type CreateMessageOptions,
  type ExecuteWebhook,
  type InteractionCallbackData,
  MessageComponentTypes,
  SeparatorSpacingSize,
} from '@discordeno/types';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { ActionRowBuilder, ComponentsBuilder, ContainerBuilder, createComponents, SectionBuilder } from '../src/builders.js';

const button = { style: ButtonStyles.Primary, customId: 'buy', label: 'Buy' };
const media = [{ media: { url: 'https://example.com/a.png' } }];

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

  it('should accept finished action rows, sections and containers', () => {
    const row = new ActionRowBuilder().addButton(button).build();
    const section = new SectionBuilder().addTextDisplay('a').setThumbnail('https://example.com/a.png').build();
    const container = new ContainerBuilder().addActionRow(row).addSection(section).build();

    expect(container.components).to.eql([row, section]);
    expect(new ComponentsBuilder().addActionRow(row).addSection(section).addContainer(container)).to.eql([row, section, container]);
  });

  it('should add every component type to the message', () => {
    const components = new ComponentsBuilder()
      .addActionRow((row) => row.addButton(button))
      .addFile('attachment://a.txt', { spoiler: true })
      .addMediaGallery(media)
      .addSection((section) => section.addTextDisplay('a').setButton({ ...button, customId: 'other' }))
      .addSeparator({ divider: false, spacing: SeparatorSpacingSize.Large })
      .addTextDisplay('b')
      .validate();

    expect(components.map((component) => component.type)).to.eql([
      MessageComponentTypes.ActionRow,
      MessageComponentTypes.File,
      MessageComponentTypes.MediaGallery,
      MessageComponentTypes.Section,
      MessageComponentTypes.Separator,
      MessageComponentTypes.TextDisplay,
    ]);
  });

  it('should add files, galleries and spoilers to a container', () => {
    const container = new ContainerBuilder().addFile('attachment://a.txt').addMediaGallery(media).setSpoiler();

    expect(container.build().spoiler).to.equal(true);
    expect(container.build().components).to.have.lengthOf(2);
  });

  it('should parse the accent color', () => {
    expect(new ContainerBuilder().setAccentColor(5).build().accentColor).to.equal(5);
    expect(new ContainerBuilder().setAccentColor('nope').build().accentColor).to.equal(0);
    expect(new ContainerBuilder().setAccentColor('RANDOM').build().accentColor).to.be.within(0, 0xffffff);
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

  it('should reject empty containers, texts and invalid sections', () => {
    expect(() => new ComponentsBuilder().addContainer(() => {}).validate()).to.throw('container');
    expect(() => new ComponentsBuilder().addTextDisplay('').validate()).to.throw('text display');
    expect(() => new ComponentsBuilder().addSection((section) => section.setButton(button)).validate()).to.throw('between 1 and 3');
    expect(() =>
      new ComponentsBuilder()
        .addSection((section) => section.addTextDisplay('1').addTextDisplay('2').addTextDisplay('3').addTextDisplay('4').setButton(button))
        .validate(),
    ).to.throw('between 1 and 3');
  });

  it('should reject too many buttons, gallery items and long descriptions', () => {
    const row = new ComponentsBuilder().addActionRow((actionRow) => {
      for (let i = 0; i < 6; i++) actionRow.addButton({ ...button, customId: `${i}` });
    });

    expect(() => row.validate()).to.throw('5 buttons');
    expect(() => new ComponentsBuilder().addMediaGallery(Array(11).fill(media[0])).validate()).to.throw('between 1 and 10');
    expect(() => new ComponentsBuilder().addMediaGallery([{ ...media[0], description: 'a'.repeat(1025) }]).validate()).to.throw('1024');
  });

  it('should validate buttons, selects and custom ids', () => {
    const validate = (data: Parameters<ActionRowBuilder['addButton']>[0]) => () =>
      new ComponentsBuilder().addActionRow((row) => row.addButton(data)).validate();

    expect(validate({ ...button, label: 'a'.repeat(81) })).to.throw('80');
    expect(validate({ style: ButtonStyles.Link, url: 'https://example.com' })).to.not.throw();
    expect(validate({ style: ButtonStyles.Premium, skuId: 1n })).to.not.throw();
    expect(validate({ style: ButtonStyles.Premium })).to.throw('skuId');
    expect(validate({ style: ButtonStyles.Primary })).to.throw('requires a customId');
    expect(validate({ ...button, customId: 'a'.repeat(101) })).to.throw('100');
    expect(() => new ComponentsBuilder().addActionRow((row) => row.addStringSelect({ customId: 'a', options: [] })).validate()).to.throw(
      'between 1 and 25',
    );
  });
});
