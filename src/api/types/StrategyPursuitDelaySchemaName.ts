import * as core from '../../core';

export const StrategyPursuitDelaySchemaName = {
  DelayFromPreviousAttempt: 'Delay from previous attempt',
} as const;

export type StrategyPursuitDelaySchemaName =
  (typeof StrategyPursuitDelaySchemaName)[keyof typeof StrategyPursuitDelaySchemaName];

export const strategyPursuitDelaySchemaName = core.cast.identity<StrategyPursuitDelaySchemaName>();
