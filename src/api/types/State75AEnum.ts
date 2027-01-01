import * as core from '../../core';

export const State75AEnum = {
  Compatible: 'compatible',
  Missing: 'missing',
  Invalid: 'invalid',
  Unavailable: 'unavailable',
} as const;

export type State75AEnum = (typeof State75AEnum)[keyof typeof State75AEnum];

export const state75AEnum = core.cast.identity<State75AEnum>();
