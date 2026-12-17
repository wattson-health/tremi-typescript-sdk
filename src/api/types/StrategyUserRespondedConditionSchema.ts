import * as core from '../../core';

/**
 * Compare a terminal Chat's explicit human-response flag. Unknown matches neither choice.

Missing flags are unknown and never match either boolean choice.
 */
export interface StrategyUserRespondedConditionSchema {
  /** Optional Chat step keys. Include inbound_conversation to use this run's incoming Chat. */
  step_keys?: string[];
  /** Value supplied for this field, interpreted according to its declared type. */
  value: boolean;
}

/**
 * Cast schema for the StrategyUserRespondedConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyUserRespondedConditionSchema =
  core.cast.identity<StrategyUserRespondedConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyUserRespondedConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyUserRespondedConditionSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['step_keys', 'value']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, step_keys: raw['step_keys'], value: raw['value'] };
  },
  ['value'],
);

/**
 * Cast schema for mapping the StrategyUserRespondedConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyUserRespondedConditionSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { step_keys: raw['step_keys'], value: raw['value'] };
  },
  ['value'],
);
