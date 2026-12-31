import type { DiscordTeam, DiscordTeamMember } from '@discordeno/types';
import { iconHashToBigInt } from '@discordeno/utils';
import type { Bot } from '../bot.js';
import { callCustomizer, type TransformerDraft } from '../transformers.js';
import type { Team, TeamMember } from './types.js';

export function transformTeam(bot: Bot, payload: Partial<DiscordTeam>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.team;
  const team = {} as TransformerDraft<Team>;

  if (props.id && payload.id !== undefined) team.id = bot.transformers.snowflake(payload.id);
  if (props.name && payload.name !== undefined) team.name = payload.name;
  if (props.icon && payload.icon) team.icon = iconHashToBigInt(payload.icon);
  if (props.ownerUserId && payload.owner_user_id !== undefined) team.ownerUserId = bot.transformers.snowflake(payload.owner_user_id);
  if (props.members && payload.members !== undefined) team.members = payload.members.map((member) => bot.transformers.teamMember(bot, member));

  return callCustomizer('team', bot, payload, team, {
    partial: extra?.partial ?? false,
  });
}

export function transformTeamMember(bot: Bot, payload: Partial<DiscordTeamMember>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.teamMember;
  const teamMember = {} as TransformerDraft<TeamMember>;

  if (props.membershipState && payload.membership_state !== undefined) teamMember.membershipState = payload.membership_state;
  if (props.teamId && payload.team_id !== undefined) teamMember.teamId = bot.transformers.snowflake(payload.team_id);
  if (props.user && payload.user !== undefined) teamMember.user = bot.transformers.user(bot, payload.user);
  if (props.role && payload.role !== undefined) teamMember.role = payload.role;

  return callCustomizer('teamMember', bot, payload, teamMember, {
    partial: extra?.partial ?? false,
  });
}
