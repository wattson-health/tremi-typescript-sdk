import * as core from '../../core';

/**
 * User guidance for resolving unclear source labels.
 */
export interface MatchIntent {
  /** Optional guidance for resolving ambiguous input sources. */
  goal?: string;
}

/**
 * Cast schema for the MatchIntent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const matchIntent = core.cast.identity<MatchIntent>();

/**
 * Cast schema for mapping API responses to the MatchIntent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const matchIntentResponse = core.cast.object((raw: any): any => {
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
 * Cast schema for mapping the MatchIntent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const matchIntentRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { goal: raw['goal'] };
}, []);
