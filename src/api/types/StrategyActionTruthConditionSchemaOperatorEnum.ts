import * as core from '../../core';

export const StrategyActionTruthConditionSchemaOperatorEnum = {
  IsTruthy: 'is_truthy',
  IsFalsy: 'is_falsy',
} as const;

export type StrategyActionTruthConditionSchemaOperatorEnum =
  (typeof StrategyActionTruthConditionSchemaOperatorEnum)[keyof typeof StrategyActionTruthConditionSchemaOperatorEnum];

export const strategyActionTruthConditionSchemaOperatorEnum =
  core.cast.identity<StrategyActionTruthConditionSchemaOperatorEnum>();
