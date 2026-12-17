import * as core from '../../core';

/**
 * Stop pursuit on a correlated incoming Call after eligible Call, Chat or SMS outreach.

Only pursuit stop rules may use this condition. Optional ``step_keys`` select
earlier Call, Chat or message steps that establish the matching number pair.
All remaining outreach channels then stop independently of the selected filter.
 */
export interface StrategyIncomingCallReceivedConditionSchema {
  /** Optional earlier Call, Chat or message step keys that establish prior outreach on the matching number pair. */
  step_keys?: string[];
}

/**
 * Cast schema for the StrategyIncomingCallReceivedConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyIncomingCallReceivedConditionSchema =
  core.cast.identity<StrategyIncomingCallReceivedConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyIncomingCallReceivedConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyIncomingCallReceivedConditionSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['step_keys']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, step_keys: raw['step_keys'] };
  },
  [],
);

/**
 * Cast schema for mapping the StrategyIncomingCallReceivedConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyIncomingCallReceivedConditionSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { step_keys: raw['step_keys'] };
  },
  [],
);
