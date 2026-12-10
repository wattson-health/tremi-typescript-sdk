import * as core from '../../core';

/**
 * Map the caller's row identifier to the accepted automation run ID.
 */
export interface PublicRunGroupRow {
  /** Caller-provided row identifier used to map the input row back to its run. */
  row_id?: string;
  /** UUID of a specific execution of an automation. */
  run_id?: string;
}

/**
 * Cast schema for the PublicRunGroupRow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicRunGroupRow = core.cast.identity<PublicRunGroupRow>();

/**
 * Cast schema for mapping API responses to the PublicRunGroupRow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicRunGroupRowResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['row_id', 'run_id']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, row_id: raw['row_id'], run_id: raw['run_id'] };
}, []);

/**
 * Cast schema for mapping the PublicRunGroupRow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicRunGroupRowRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { row_id: raw['row_id'], run_id: raw['run_id'] };
}, []);
