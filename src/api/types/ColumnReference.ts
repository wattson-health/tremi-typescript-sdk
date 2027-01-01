import * as core from '../../core';
import { ColumnReferenceTypeEnum, columnReferenceTypeEnum } from './ColumnReferenceTypeEnum';

/**
 * A header or a structural representative in an exact collection.
 */
export interface ColumnReference {
  /** Request-local page reference. */
  page_ref: string;
  /** Node reference within that page. */
  ref: string;
  /** * `column` - column */
  type: ColumnReferenceTypeEnum;
  /** Collection owning the selected column. */
  collection_ref: string;
}

/**
 * Cast schema for the ColumnReference model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const columnReference = core.cast.identity<ColumnReference>();

/**
 * Cast schema for mapping API responses to the ColumnReference application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const columnReferenceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['page_ref', 'ref', 'type', 'collection_ref']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      type: raw['type'],
      collection_ref: raw['collection_ref'],
    };
  },
  ['page_ref', 'ref', 'type', 'collection_ref'],
);

/**
 * Cast schema for mapping the ColumnReference application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const columnReferenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      type: raw['type'],
      collection_ref: raw['collection_ref'],
    };
  },
  ['page_ref', 'ref', 'type', 'collection_ref'],
);
