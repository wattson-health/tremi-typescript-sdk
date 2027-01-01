import * as core from '../../core';

/**
 * One run and its inspected conversation attempts.
 */
export interface Citation {
  /** Inspected run of the authorized automation. */
  run_id: string;
  /** Inspected attempt IDs, empty for run-level evidence. */
  attempt_ids: string[];
}

/**
 * Cast schema for the Citation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const citation = core.cast.identity<Citation>();

/**
 * Cast schema for mapping API responses to the Citation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const citationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['run_id', 'attempt_ids']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, run_id: raw['run_id'], attempt_ids: raw['attempt_ids'] };
  },
  ['run_id', 'attempt_ids'],
);

/**
 * Cast schema for mapping the Citation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const citationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { run_id: raw['run_id'], attempt_ids: raw['attempt_ids'] };
  },
  ['run_id', 'attempt_ids'],
);
