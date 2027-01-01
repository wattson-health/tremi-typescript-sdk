import * as core from '../../core';

export const MatchSourceTypeEnum = {
  Field: 'field',
  Column: 'column',
  Fact: 'fact',
} as const;

export type MatchSourceTypeEnum = (typeof MatchSourceTypeEnum)[keyof typeof MatchSourceTypeEnum];

export const matchSourceTypeEnum = core.cast.identity<MatchSourceTypeEnum>();
