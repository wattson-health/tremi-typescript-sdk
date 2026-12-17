import * as core from '../../core';

/**
 * Match a voicemail disconnection or an explicit voicemail observation on a terminal call.

A false result leaves human participation uncertain. This condition can be
true on the same attempt as call_answered.
 */
export interface StrategyReachedVoicemailConditionSchema {
  /** Optional Call step keys. Include inbound_conversation to use this run's incoming Call. */
  step_keys?: string[];
}

/**
 * Cast schema for the StrategyReachedVoicemailConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyReachedVoicemailConditionSchema =
  core.cast.identity<StrategyReachedVoicemailConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyReachedVoicemailConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyReachedVoicemailConditionSchemaResponse = core.cast.object((raw: any): any => {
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
}, []);

/**
 * Cast schema for mapping the StrategyReachedVoicemailConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyReachedVoicemailConditionSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { step_keys: raw['step_keys'] };
}, []);
