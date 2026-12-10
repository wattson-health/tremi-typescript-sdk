import * as core from '../../core';
import {
  StrategyActionComparisonConditionSchema as _StrategyActionComparisonConditionSchema,
  strategyActionComparisonConditionSchema,
  strategyActionComparisonConditionSchemaRequest,
  strategyActionComparisonConditionSchemaResponse,
} from './StrategyActionComparisonConditionSchema';
import {
  StrategyActionTruthConditionSchema as _StrategyActionTruthConditionSchema,
  strategyActionTruthConditionSchema,
  strategyActionTruthConditionSchemaRequest,
  strategyActionTruthConditionSchemaResponse,
} from './StrategyActionTruthConditionSchema';

/**
 * Cast schema for the DraftCompletionActionRunWhen model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionRunWhen = core.cast.identity<DraftCompletionActionRunWhen>();

export type DraftCompletionActionRunWhen =
  | DraftCompletionActionRunWhen.Equals
  | DraftCompletionActionRunWhen.GreaterThan
  | DraftCompletionActionRunWhen.GreaterThanOrEqual
  | DraftCompletionActionRunWhen.IsFalsy
  | DraftCompletionActionRunWhen.IsTruthy
  | DraftCompletionActionRunWhen.LessThan
  | DraftCompletionActionRunWhen.LessThanOrEqual
  | DraftCompletionActionRunWhen.NotEquals;

export namespace DraftCompletionActionRunWhen {
  export interface Equals extends _StrategyActionComparisonConditionSchema {
    operator: 'equals';
  }
  export interface GreaterThan extends _StrategyActionComparisonConditionSchema {
    operator: 'greater_than';
  }
  export interface GreaterThanOrEqual extends _StrategyActionComparisonConditionSchema {
    operator: 'greater_than_or_equal';
  }
  export interface IsFalsy extends _StrategyActionTruthConditionSchema {
    operator: 'is_falsy';
  }
  export interface IsTruthy extends _StrategyActionTruthConditionSchema {
    operator: 'is_truthy';
  }
  export interface LessThan extends _StrategyActionComparisonConditionSchema {
    operator: 'less_than';
  }
  export interface LessThanOrEqual extends _StrategyActionComparisonConditionSchema {
    operator: 'less_than_or_equal';
  }
  export interface NotEquals extends _StrategyActionComparisonConditionSchema {
    operator: 'not_equals';
  }
}

export const draftCompletionActionRunWhenResponse =
  core.cast.identity<DraftCompletionActionRunWhen>();

export const draftCompletionActionRunWhenRequest =
  core.cast.identity<DraftCompletionActionRunWhen>();
