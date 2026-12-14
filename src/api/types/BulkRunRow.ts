import * as core from '../../core';

/**
 * Mapped cells and stable source position, independent of table sorting.
 */
export interface BulkRunRow {
  /** Caller-provided row identifier used to map the input row back to its run. */
  row_id: string;
  /** Zero-based position of this row in the original source order. */
  position: number;
  /** Whether to include this row in validation and batch acceptance. */
  selected?: boolean;
  /** Map automation input names to raw cell values to normalize for this row. */
  inputs: Record<string, unknown>;
  /** Caller-chosen keys and JSON values to store on the run created for this selected row. Use these to associate the run with an external record. */
  metadata?: Record<string, unknown>;
  /** Caller-requested start time, before adjustments for configured hours. */
  scheduled_at?: string | null;
}

/**
 * Cast schema for the BulkRunRow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const bulkRunRow = core.cast.identity<BulkRunRow>();

/**
 * Cast schema for mapping API responses to the BulkRunRow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const bulkRunRowResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'row_id',
      'position',
      'selected',
      'inputs',
      'metadata',
      'scheduled_at',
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
      position: raw['position'],
      selected: raw['selected'],
      inputs: raw['inputs'],
      metadata: raw['metadata'],
      scheduled_at: raw['scheduled_at'],
    };
  },
  ['row_id', 'position', 'inputs'],
);

/**
 * Cast schema for mapping the BulkRunRow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const bulkRunRowRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      row_id: raw['row_id'],
      position: raw['position'],
      selected: raw['selected'],
      inputs: raw['inputs'],
      metadata: raw['metadata'],
      scheduled_at: raw['scheduled_at'],
    };
  },
  ['row_id', 'position', 'inputs'],
);
