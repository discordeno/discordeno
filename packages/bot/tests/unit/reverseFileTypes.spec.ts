import {
  ApplicationCommandOptionTypes,
  type DiscordApplicationCommandOption,
  type DiscordFileUploadComponent,
  MessageComponentTypes,
} from '@discordeno/types';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { createBot } from '../../src/bot.js';
import { createDesiredPropertiesObject } from '../../src/desiredProperties.js';
import type { Component } from '../../src/transformers/types.js';

const bot = createBot({ token: 'MTIz.test.test', desiredProperties: createDesiredPropertiesObject({}, true) });

describe('reverse transformers', () => {
  it('keeps file_types of a file upload component', () => {
    const payload: DiscordFileUploadComponent = { type: MessageComponentTypes.FileUpload, custom_id: 'upload', file_types: ['.png'] };
    const component = bot.transformers.component(bot, payload);
    const result = bot.transformers.reverse.component(bot, component as unknown as Component) as DiscordFileUploadComponent;

    expect(result.file_types).to.deep.equal(['.png']);
  });

  it('keeps file_types of an attachment command option', () => {
    const payload: DiscordApplicationCommandOption = {
      type: ApplicationCommandOptionTypes.Attachment,
      name: 'file',
      description: 'A file',
      file_types: ['.png'],
    };
    const option = bot.transformers.applicationCommandOption(bot, payload);
    const result = bot.transformers.reverse.applicationCommandOption(bot, option);

    expect(result.file_types).to.deep.equal(['.png']);
  });
});
