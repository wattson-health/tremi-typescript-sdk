import * as core from '../../core';
import {
  PublicBulkRunResultRow,
  publicBulkRunResultRow,
  publicBulkRunResultRowRequest,
  publicBulkRunResultRowResponse,
} from './PublicBulkRunResultRow';

/**
 * Return the group and its frozen acceptance receipt for exact retries.
 */
export interface PublicBulkRunResult {
  /** UUID of the stable acceptance receipt. Use group_id for current batch progress. */
  batch_id: string;
  /** Accepted rows mapped from each caller-provided row_id to its run_id, with requested and effective schedules. Replays return the original mapping. */
  rows: PublicBulkRunResultRow[];
  /** UUID of the accepted run group, or null if the receipt has no linked group. Each accepted row still has its own run_id. */
  group_id: string | null;
}

/**
 * Cast schema for the PublicBulkRunResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicBulkRunResult = core.cast.identity<PublicBulkRunResult>();

/**
 * Cast schema for mapping API responses to the PublicBulkRunResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicBulkRunResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['batch_id', 'rows', 'group_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      batch_id: raw['batch_id'],
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) =>
            v == null ? v : publicBulkRunResultRowResponse.parse(v),
          )
        : (raw['rows'] as any),
      group_id: raw['group_id'],
    };
  },
  ['batch_id', 'rows', 'group_id'],
);

/**
 * Cast schema for mapping the PublicBulkRunResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicBulkRunResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      batch_id: raw['batch_id'],
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) =>
            v == null ? v : publicBulkRunResultRowRequest.parse(v),
          )
        : (raw['rows'] as any),
      group_id: raw['group_id'],
    };
  },
  ['batch_id', 'rows', 'group_id'],
);
