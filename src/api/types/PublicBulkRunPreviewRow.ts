import * as core from '../../core';

/**
 * Report row errors and effective schedules without echoing resolved inputs.
 */
export interface PublicBulkRunPreviewRow {
  /** Caller-provided row identifier used to map the input row back to its run. */
  row_id: string;
  /** Whether to include this row in validation and batch acceptance. */
  selected: boolean;
  /** The row-level JSON metadata that will be attached to this run if you submit the batch. */
  metadata?: Record<string, unknown>;
  /** Validation problems that prevent this item or request from being accepted. */
  errors: Record<string, string[]>;
  /** Caller-requested start time, before adjustments for configured hours. */
  scheduled_at: string | null;
  /** First-outreach time after applying the automation's scheduling policies. */
  effective_scheduled_at: string | null;
}

/**
 * Cast schema for the PublicBulkRunPreviewRow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicBulkRunPreviewRow = core.cast.identity<PublicBulkRunPreviewRow>();

/**
 * Cast schema for mapping API responses to the PublicBulkRunPreviewRow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicBulkRunPreviewRowResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'row_id',
      'selected',
      'metadata',
      'errors',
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
      selected: raw['selected'],
      metadata: raw['metadata'],
      errors: raw['errors'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
    };
  },
  ['row_id', 'selected', 'errors', 'scheduled_at', 'effective_scheduled_at'],
);

/**
 * Cast schema for mapping the PublicBulkRunPreviewRow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicBulkRunPreviewRowRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      row_id: raw['row_id'],
      selected: raw['selected'],
      metadata: raw['metadata'],
      errors: raw['errors'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
    };
  },
  ['row_id', 'selected', 'errors', 'scheduled_at', 'effective_scheduled_at'],
);
