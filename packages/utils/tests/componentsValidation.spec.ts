import { ButtonStyles, MessageComponentTypes, SeparatorSpacingSize } from '@discordeno/types';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { ActionRowBuilder, ComponentsBuilder, ContainerBuilder, SectionBuilder } from '../src/builders.js';

const button = { style: ButtonStyles.Primary, customId: 'buy', label: 'Buy' };
const media = [{ media: { url: 'https://example.com/a.png' } }];

describe('builders/components.ts validation', () => {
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

    expect(container.component.spoiler).to.equal(true);
    expect(container.component.components).to.have.lengthOf(2);
  });

  it('should parse the accent color', () => {
    expect(new ContainerBuilder().setAccentColor(5).component.accentColor).to.equal(5);
    expect(new ContainerBuilder().setAccentColor('nope').component.accentColor).to.equal(0);
    expect(new ContainerBuilder().setAccentColor('RANDOM').component.accentColor).to.be.within(0, 0xffffff);
  });

  it('should add every select menu to an action row', () => {
    const row = new ActionRowBuilder()
      .addStringSelect({ customId: 'a', options: [{ label: 'a', value: 'a' }] })
      .addUserSelect({ customId: 'b' })
      .addRoleSelect({ customId: 'c' })
      .addMentionableSelect({ customId: 'd' })
      .addChannelSelect({ customId: 'e' });

    expect(row.component.components.map((component) => component.type)).to.eql([
      MessageComponentTypes.StringSelect,
      MessageComponentTypes.UserSelect,
      MessageComponentTypes.RoleSelect,
      MessageComponentTypes.MentionableSelect,
      MessageComponentTypes.ChannelSelect,
    ]);
  });

  it('should require a section accessory', () => {
    expect(() => new SectionBuilder().addTextDisplay('a').build()).to.throw('accessory');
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
