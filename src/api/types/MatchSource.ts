import * as core from '../../core';
import { MatchSourceTypeEnum, matchSourceTypeEnum } from './MatchSourceTypeEnum';

/**
 * Page field, collection column or supplied fact identity.
 */
export interface MatchSource {
  /** * `field` - field
   * `column` - column
   * `fact` - fact */
  type: MatchSourceTypeEnum;
  /** Page qualifying the field or column. */
  page_ref?: string;
  /** Exact observation on that page. */
  ref?: string;
  /** Collection owning this column. */
  collection_ref?: string;
  /** Supplied fact identity. */
  key?: string;
}

/**
 * Cast schema for the MatchSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const matchSource = core.cast.identity<MatchSource>();

/**
 * Cast schema for mapping API responses to the MatchSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const matchSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'page_ref', 'ref', 'collection_ref', 'key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      collection_ref: raw['collection_ref'],
      key: raw['key'],
    };
  },
  ['type'],
);

/**
 * Cast schema for mapping the MatchSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const matchSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      collection_ref: raw['collection_ref'],
      key: raw['key'],
    };
  },
  ['type'],
);
