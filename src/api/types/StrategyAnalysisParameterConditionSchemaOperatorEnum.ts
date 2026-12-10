import * as core from '../../core';

export const StrategyAnalysisParameterConditionSchemaOperatorEnum = {
  IsTruthy: 'is_truthy',
  IsFalsy: 'is_falsy',
  Equals: 'equals',
  NotEquals: 'not_equals',
  GreaterThan: 'greater_than',
  GreaterThanOrEqual: 'greater_than_or_equal',
  LessThan: 'less_than',
  LessThanOrEqual: 'less_than_or_equal',
} as const;

export type StrategyAnalysisParameterConditionSchemaOperatorEnum =
  (typeof StrategyAnalysisParameterConditionSchemaOperatorEnum)[keyof typeof StrategyAnalysisParameterConditionSchemaOperatorEnum];

export const strategyAnalysisParameterConditionSchemaOperatorEnum =
  core.cast.identity<StrategyAnalysisParameterConditionSchemaOperatorEnum>();
