import * as core from '../../core';

/**
 * Match when an applicable two-way Retell chat reaches its terminal event.

``step_keys`` follows the same filtering semantics as call-answer conditions,
but every referenced step must use the ``chat`` channel.
 */
export interface StrategyChatEndedConditionSchema {
  /** Configured outreach steps to which this condition applies. */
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
