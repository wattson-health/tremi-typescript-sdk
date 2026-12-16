import * as core from '../../core';

export const UserSentimentEnum = {
  Positive: 'Positive',
  Negative: 'Negative',
  Neutral: 'Neutral',
  Unknown: 'Unknown',
} as const;

export type UserSentimentEnum = (typeof UserSentimentEnum)[keyof typeof UserSentimentEnum];

export const userSentimentEnum = core.cast.identity<UserSentimentEnum>();
