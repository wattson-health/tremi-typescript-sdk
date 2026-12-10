import * as core from '../../core';

/**
 * Associate the caller's row identifier with one accepted run.
 */
export interface PublicBulkRunResultRow {
  /** Caller-provided row identifier used to map the input row back to its run. */
  row_id: string;
  /** UUID of a specific execution of an automation. */
  run_id: string;
  /** Caller-requested start time, before adjustments for configured hours. */
  scheduled_at: string | null;
  /** First-outreach time after applying the automation's scheduling policies. */
  effective_scheduled_at: string | null;
}

/**
 * Cast schema for the PublicBulkRunResultRow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicBulkRunResultRow = core.cast.identity<PublicBulkRunResultRow>();

/**
 * Cast schema for mapping API responses to the PublicBulkRunResultRow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicBulkRunResultRowResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'row_id',
      'run_id',
      'scheduled_at',
      'effective_scheduled_at',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      row_id: raw['row_id'],
      run_id: raw['run_id'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
    };
  },
  ['row_id', 'run_id', 'scheduled_at', 'effective_scheduled_at'],
);

/**
 * Cast schema for mapping the PublicBulkRunResultRow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicBulkRunResultRowRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      row_id: raw['row_id'],
      run_id: raw['run_id'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
    };
  },
  ['row_id', 'run_id', 'scheduled_at', 'effective_scheduled_at'],
);
