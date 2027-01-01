import * as core from '../../core';

/**
 * Underlying record, or null for a page form.
 */
export interface PopulationRowRecord {
  /** Included page reference. */
  page_ref: string;
  /** Local reference on the specified page. */
  ref: string;
}

/**
 * Cast schema for the PopulationRowRecord model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationRowRecord = core.cast.identity<PopulationRowRecord>();

/**
 * Cast schema for mapping API responses to the PopulationRowRecord application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationRowRecordResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['page_ref', 'ref']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, page_ref: raw['page_ref'], ref: raw['ref'] };
  },
  ['page_ref', 'ref'],
);

/**
 * Cast schema for mapping the PopulationRowRecord application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationRowRecordRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { page_ref: raw['page_ref'], ref: raw['ref'] };
  },
  ['page_ref', 'ref'],
);
