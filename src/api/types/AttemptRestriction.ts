import * as core from '../../core';

/**
 * Selected attempt within its run, kept distinct from run-level scope.
 */
export interface AttemptRestriction {
  /** Owning run identity. */
  run_id: string;
  /** Exact conversation attempt identity. */
  attempt_id: string;
}

/**
 * Cast schema for the AttemptRestriction model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const attemptRestriction = core.cast.identity<AttemptRestriction>();

/**
 * Cast schema for mapping API responses to the AttemptRestriction application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const attemptRestrictionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['run_id', 'attempt_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, run_id: raw['run_id'], attempt_id: raw['attempt_id'] };
  },
  ['run_id', 'attempt_id'],
);

/**
 * Cast schema for mapping the AttemptRestriction application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const attemptRestrictionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { run_id: raw['run_id'], attempt_id: raw['attempt_id'] };
  },
  ['run_id', 'attempt_id'],
);
