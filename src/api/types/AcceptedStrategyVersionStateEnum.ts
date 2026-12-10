import * as core from '../../core';

export const AcceptedStrategyVersionStateEnum = {
  Known: 'known',
  Mixed: 'mixed',
  Unknown: 'unknown',
} as const;

export type AcceptedStrategyVersionStateEnum =
  (typeof AcceptedStrategyVersionStateEnum)[keyof typeof AcceptedStrategyVersionStateEnum];

export const acceptedStrategyVersionStateEnum =
  core.cast.identity<AcceptedStrategyVersionStateEnum>();
