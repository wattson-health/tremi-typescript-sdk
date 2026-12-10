import * as core from '../../core';

export const StrategyActionComparisonConditionSchemaOperatorEnum = {
  Equals: 'equals',
  NotEquals: 'not_equals',
  GreaterThan: 'greater_than',
  GreaterThanOrEqual: 'greater_than_or_equal',
  LessThan: 'less_than',
  LessThanOrEqual: 'less_than_or_equal',
} as const;

export type StrategyActionComparisonConditionSchemaOperatorEnum =
  (typeof StrategyActionComparisonConditionSchemaOperatorEnum)[keyof typeof StrategyActionComparisonConditionSchemaOperatorEnum];

export const strategyActionComparisonConditionSchemaOperatorEnum =
  core.cast.identity<StrategyActionComparisonConditionSchemaOperatorEnum>();
