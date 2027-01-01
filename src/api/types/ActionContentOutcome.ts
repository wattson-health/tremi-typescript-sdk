import * as core from '../../core';

export const ActionContentOutcome = {
  Success: 'success',
  Failure: 'failure',
  Both: 'both',
} as const;

export type ActionContentOutcome = (typeof ActionContentOutcome)[keyof typeof ActionContentOutcome];

export const actionContentOutcome = core.cast.identity<ActionContentOutcome>();
