import * as core from '../../core';
import {
  StrategyActionTruthConditionSchemaSource,
  strategyActionTruthConditionSchemaSource,
  strategyActionTruthConditionSchemaSourceRequest,
  strategyActionTruthConditionSchemaSourceResponse,
} from './StrategyActionTruthConditionSchemaSource';
import {
  StrategyActionTruthConditionSchemaOperatorEnum,
  strategyActionTruthConditionSchemaOperatorEnum,
} from './StrategyActionTruthConditionSchemaOperatorEnum';

/**
 * Test truthiness without accepting an unused comparison value.
 */
export interface StrategyActionTruthConditionSchema {
  /** Where the configured or captured value comes from. */
  source: StrategyActionTruthConditionSchemaSource;
  /** Whether the rule requires a populated value before it can match. */
  require_value?: boolean;
  operator: StrategyActionTruthConditionSchemaOperatorEnum;
}

export namespace StrategyActionTruthConditionSchema {
  export type Source = StrategyActionTruthConditionSchemaSource;
}

/**
 * Cast schema for the StrategyActionTruthConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActionTruthConditionSchema =
  core.cast.identity<StrategyActionTruthConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyActionTruthConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActionTruthConditionSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['source', 'require_value', 'operator']);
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
    };
  },
  ['source', 'operator'],
);

/**
 * Cast schema for mapping the StrategyActionTruthConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActionTruthConditionSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      source: raw['source'],
      require_value: raw['require_value'],
      operator: raw['operator'],
    };
  },
  ['source', 'operator'],
);
