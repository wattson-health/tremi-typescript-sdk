import * as core from '../../core';

export const StrategyCompletionTimeoutSchemaName = {
  CompletionTimeout: 'Completion timeout',
} as const;

export type StrategyCompletionTimeoutSchemaName =
  (typeof StrategyCompletionTimeoutSchemaName)[keyof typeof StrategyCompletionTimeoutSchemaName];

export const strategyCompletionTimeoutSchemaName =
  core.cast.identity<StrategyCompletionTimeoutSchemaName>();
