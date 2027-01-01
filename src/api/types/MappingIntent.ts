import * as core from '../../core';

/**
 * Optional mapping guidance without result values.
 */
export interface MappingIntent {
  /** Optional mapping purpose without record values. */
  goal?: string;
}

/**
 * Cast schema for the MappingIntent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const mappingIntent = core.cast.identity<MappingIntent>();

/**
 * Cast schema for mapping API responses to the MappingIntent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const mappingIntentResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['goal']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, goal: raw['goal'] };
}, []);

/**
 * Cast schema for mapping the MappingIntent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const mappingIntentRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { goal: raw['goal'] };
}, []);
