import type { DiscordPoll, DiscordPollAnswer, DiscordPollAnswerCount, DiscordPollMedia, DiscordPollResult } from '@discordeno/types';
import type { Bot } from '../bot.js';
import type { DesiredPropertiesBehavior, SetupDesiredProps, TransformersDesiredProperties } from '../desiredProperties.js';
import { callCustomizer } from '../transformers.js';
import type { Poll, PollAnswer, PollAnswerCount, PollMedia, PollResult } from './types.js';

export function transformPoll(bot: Bot, payload: Partial<DiscordPoll>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.poll;
  const poll = {} as SetupDesiredProps<Poll, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.question && payload.question) poll.question = bot.transformers.pollMedia(bot, payload.question);
  if (props.answers && payload.answers) poll.answers = payload.answers.map((x) => bot.transformers.pollAnswer(bot, x));
  if (props.expiry && payload.expiry) poll.expiry = Date.parse(payload.expiry);
  if (props.allowMultiselect && payload.allow_multiselect) poll.allowMultiselect = payload.allow_multiselect;
  if (props.layoutType && payload.layout_type !== undefined) poll.layoutType = payload.layout_type;
  if (props.results && payload.results) poll.results = bot.transformers.pollResult(bot, payload.results);

  return callCustomizer('poll', bot, payload, poll, {
    partial: extra?.partial ?? false,
  });
}

export function transformPollResult(bot: Bot, payload: Partial<DiscordPollResult>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.pollResult;
  const pollResult = {} as SetupDesiredProps<PollResult, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.isFinalized && payload.is_finalized) pollResult.isFinalized = payload.is_finalized;
  if (props.answerCounts && payload.answer_counts)
    pollResult.answerCounts = payload.answer_counts.map((x) => bot.transformers.pollAnswerCount(bot, x));

  return callCustomizer('pollResult', bot, payload, pollResult, {
    partial: extra?.partial ?? false,
  });
}

export function transformPollAnswer(bot: Bot, payload: Partial<DiscordPollAnswer>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.pollAnswer;
  const pollAnswer = {} as SetupDesiredProps<PollAnswer, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.answerId && payload.answer_id) pollAnswer.answerId = payload.answer_id;
  if (props.pollMedia && payload.poll_media) pollAnswer.pollMedia = bot.transformers.pollMedia(bot, payload.poll_media);

  return callCustomizer('pollAnswer', bot, payload, pollAnswer, {
    partial: extra?.partial ?? false,
  });
}

export function transformPollAnswerCount(bot: Bot, payload: Partial<DiscordPollAnswerCount>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.pollAnswerCount;
  const pollAnswerCount = {} as SetupDesiredProps<PollAnswerCount, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.meVoted && payload.me_voted) pollAnswerCount.meVoted = payload.me_voted;
  if (props.count && payload.count !== undefined) pollAnswerCount.count = payload.count;
  if (props.id && payload.id) pollAnswerCount.id = payload.id;

  return callCustomizer('pollAnswerCount', bot, payload, pollAnswerCount, {
    partial: extra?.partial ?? false,
  });
}

export function transformPollMedia(bot: Bot, payload: Partial<DiscordPollMedia>, extra?: { partial?: boolean }) {
  const props = bot.transformers.desiredProperties.pollMedia;
  const pollMedia = {} as SetupDesiredProps<PollMedia, TransformersDesiredProperties, DesiredPropertiesBehavior>;

  if (props.text && payload.text) pollMedia.text = payload.text;
  if (props.emoji && payload.emoji) pollMedia.emoji = bot.transformers.emoji(bot, payload.emoji, { partial: true });

  return callCustomizer('pollMedia', bot, payload, pollMedia, {
    partial: extra?.partial ?? false,
  });
}
