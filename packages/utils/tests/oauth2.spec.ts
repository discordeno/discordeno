import { DiscordApplicationIntegrationType, OAuth2Scope } from '@discordeno/types';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { createOAuth2Link } from '../src/oauth2.js';

describe('oauth2.ts', () => {
  describe('createOAuth2Link function', () => {
    const clientId = '270010330782892032';
    const scope = [OAuth2Scope.ApplicationsCommands];
    const base = `https://discord.com/oauth2/authorize?client_id=${clientId}&scope=applications.commands`;

    it('will add the integration type for a guild install', () => {
      expect(createOAuth2Link({ clientId, scope, integrationType: DiscordApplicationIntegrationType.GuildInstall })).to.equal(
        `${base}&integration_type=0`,
      );
    });

    it('will add the integration type for a user install', () => {
      expect(createOAuth2Link({ clientId, scope, integrationType: DiscordApplicationIntegrationType.UserInstall })).to.equal(
        `${base}&integration_type=1`,
      );
    });

    it('will not add the integration type when it is not given', () => {
      expect(createOAuth2Link({ clientId, scope })).to.equal(base);
    });
  });
});
