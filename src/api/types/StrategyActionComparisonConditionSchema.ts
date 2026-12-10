import * as core from '../../core';
import {
  StrategyActionComparisonConditionSchemaSource,
  strategyActionComparisonConditionSchemaSource,
  strategyActionComparisonConditionSchemaSourceRequest,
  strategyActionComparisonConditionSchemaSourceResponse,
} from './StrategyActionComparisonConditionSchemaSource';
import {
  StrategyActionComparisonConditionSchemaOperatorEnum,
  strategyActionComparisonConditionSchemaOperatorEnum,
} from './StrategyActionComparisonConditionSchemaOperatorEnum';

/**
 * Compare a resolved value with an explicitly supplied JSON value.
 */
export interface StrategyActionComparisonConditionSchema {
  /** Where the configured or captured value comes from. */
  source: StrategyActionComparisonConditionSchemaSource;
  /** Whether the rule requires a populated value before it can match. */
  require_value?: boolean;
  operator: StrategyActionComparisonConditionSchemaOperatorEnum;
  value?: unknown;
}

export namespace StrategyActionComparisonConditionSchema {
  export type Source = StrategyActionComparisonConditionSchemaSource;
}

/**
 * Cast schema for the StrategyActionComparisonConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActionComparisonConditionSchema =
  core.cast.identity<StrategyActionComparisonConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyActionComparisonConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActionComparisonConditionSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['source', 'require_value', 'operator', 'value']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      source: raw['source'],
      require_value: raw['require_value'],
      operator: raw['operator'],
      value: raw['value'],
    };
  },
  ['source', 'operator'],
);

/**
 * Cast schema for mapping the StrategyActionComparisonConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActionComparisonConditionSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      source: raw['source'],
      require_value: raw['require_value'],
      operator: raw['operator'],
      value: raw['value'],
    };
  },
  ['source', 'operator'],
);
