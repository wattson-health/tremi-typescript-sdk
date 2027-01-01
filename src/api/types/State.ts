import * as core from '../../core';

export const State = {
  Proposed: 'proposed',
} as const;

export type State = (typeof State)[keyof typeof State];

export const state = core.cast.identity<State>();
