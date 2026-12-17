import * as core from '../../core';
import {
  StrategyAnalysisParameterConditionSchemaOperatorEnum,
  strategyAnalysisParameterConditionSchemaOperatorEnum,
} from './StrategyAnalysisParameterConditionSchemaOperatorEnum';
import { ComparisonModeEnum, comparisonModeEnum } from './ComparisonModeEnum';

/**
 * Compare a named scalar finding from an exact Call or Chat step. Missing evidence never matches.

Use ``inbound_conversation`` as the step key to select this run's own
incoming Call or Chat. Missing fields never match, including negative
comparisons. Exact equality keeps booleans, text and numbers distinct.
``comparison_mode`` optionally recognizes explicit Boolean-like text aliases.
Truthiness operators do not take a comparison value.
 */
export interface StrategyAnalysisParameterConditionSchema {
  /** One Call or Chat step key. Use inbound_conversation for the conversation that started this run. */
  step_key: string;
  /** Exact key of a caller-defined scalar analysis finding from the selected Call or Chat step. To verify human participation, choose an explicit finding such as human_participated. Missing evidence matches neither positive nor negative conditions. */
  parameter_key: string;
  operator?: StrategyAnalysisParameterConditionSchemaOperatorEnum;
  value?: unknown;
  comparison_mode?: ComparisonModeEnum;
}

/**
 * Cast schema for the StrategyAnalysisParameterConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisParameterConditionSchema =
  core.cast.identity<StrategyAnalysisParameterConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisParameterConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisParameterConditionSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'step_key',
      'parameter_key',
      'operator',
      'value',
      'comparison_mode',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      step_key: raw['step_key'],
      parameter_key: raw['parameter_key'],
      operator: raw['operator'],
      value: raw['value'],
      comparison_mode: raw['comparison_mode'],
    };
  },
  ['step_key', 'parameter_key'],
);

/**
 * Cast schema for mapping the StrategyAnalysisParameterConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisParameterConditionSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      step_key: raw['step_key'],
      parameter_key: raw['parameter_key'],
      operator: raw['operator'],
      value: raw['value'],
      comparison_mode: raw['comparison_mode'],
    };
  },
  ['step_key', 'parameter_key'],
);
