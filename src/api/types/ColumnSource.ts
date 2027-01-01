import * as core from '../../core';
import { ColumnSourceType, columnSourceType } from './ColumnSourceType';

/**
 * Column identity anchored to its owning collection and page.
 */
export interface ColumnSource {
  /** Included page reference. */
  page_ref: string;
  /** Local reference on the specified page. */
  ref: string;
  /** Collection column source. */
  type: 'column';
  /** Owning collection on the supplied page. */
  collection_ref: string;
}

export namespace ColumnSource {
  export type Type = ColumnSourceType;
  export const Type = ColumnSourceType;
}

/**
 * Cast schema for the ColumnSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const columnSource = core.cast.identity<ColumnSource>();

/**
 * Cast schema for mapping API responses to the ColumnSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const columnSourceResponse = core.cast.object(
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
 * Cast schema for mapping the ColumnSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const columnSourceRequest = core.cast.object(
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
