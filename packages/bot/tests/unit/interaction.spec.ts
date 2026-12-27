import { type DiscordInteraction, InteractionTypes, MessageFlags } from '@discordeno/types';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import sinon from 'sinon';
import { createBot } from '../../src/bot.js';

describe('interaction.respond', () => {
  it('does not keep the ephemeral flag on the response object of the caller', async () => {
    const bot = createBot({
      // The first part of a token is the bot id, base64 encoded.
      token: `${btoa('1')}.test.test`,
      desiredProperties: { interaction: { id: true, token: true, type: true } },
    });
    const send = sinon.stub(bot.helpers, 'sendInteractionResponse').resolves();
    const payload = { id: '2', token: 'token', type: InteractionTypes.ApplicationCommand } as DiscordInteraction;
    const response = { content: 'hello' };

    await bot.transformers.interaction(bot, payload).respond(response, { isPrivate: true });
    await bot.transformers.interaction(bot, payload).respond(response);

    expect(send.firstCall.args[2].data).to.deep.equal({ content: 'hello', flags: MessageFlags.Ephemeral });
    expect(send.secondCall.args[2].data).to.deep.equal({ content: 'hello' });
  });
});
