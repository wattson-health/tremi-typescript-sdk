import * as core from '../../core';

/**
 * Match when a two-way chat becomes terminal, regardless of human participation.

Filter by Chat step keys or explicitly include ``inbound_conversation`` to
use this run's own incoming Chat. An empty list retains unfiltered matching.
 */
export interface StrategyChatEndedConditionSchema {
  /** Optional Chat step keys. Include inbound_conversation to use this run's incoming Chat. */
  step_keys?: string[];
}

/**
 * Cast schema for the StrategyChatEndedConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyChatEndedConditionSchema =
  core.cast.identity<StrategyChatEndedConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyChatEndedConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyChatEndedConditionSchemaResponse = core.cast.object((raw: any): any => {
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
 * Cast schema for mapping the StrategyChatEndedConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyChatEndedConditionSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { step_keys: raw['step_keys'] };
}, []);
