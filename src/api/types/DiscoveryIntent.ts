import * as core from '../../core';

/**
 * Optional goal for discovery beyond the selected page.
 */
export interface DiscoveryIntent {
  /** Optional goal. With a blank goal, use the supplied page or facts. */
  goal?: string;
}

/**
 * Cast schema for the DiscoveryIntent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoveryIntent = core.cast.identity<DiscoveryIntent>();

/**
 * Cast schema for mapping API responses to the DiscoveryIntent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoveryIntentResponse = core.cast.object((raw: any): any => {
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
 * Cast schema for mapping the DiscoveryIntent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoveryIntentRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { goal: raw['goal'] };
}, []);
