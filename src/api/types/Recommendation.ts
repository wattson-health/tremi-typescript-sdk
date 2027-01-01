import * as core from '../../core';

/**
 * A relevant existing automation.
 */
export interface Recommendation {
  /** Available automation ID from the workspace catalog. */
  automation_id: string;
  /** Why this automation fits the goal or evidence. */
  reason: string;
}

/**
 * Cast schema for the Recommendation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recommendation = core.cast.identity<Recommendation>();

/**
 * Cast schema for mapping API responses to the Recommendation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recommendationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['automation_id', 'reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, automation_id: raw['automation_id'], reason: raw['reason'] };
  },
  ['automation_id', 'reason'],
);

/**
 * Cast schema for mapping the Recommendation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recommendationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { automation_id: raw['automation_id'], reason: raw['reason'] };
  },
  ['automation_id', 'reason'],
);
