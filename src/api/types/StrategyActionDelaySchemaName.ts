import * as core from '../../core';

export const StrategyActionDelaySchemaName = {
  DelayBeforeAction: 'Delay before action',
} as const;

export type StrategyActionDelaySchemaName =
  (typeof StrategyActionDelaySchemaName)[keyof typeof StrategyActionDelaySchemaName];

export const strategyActionDelaySchemaName = core.cast.identity<StrategyActionDelaySchemaName>();
