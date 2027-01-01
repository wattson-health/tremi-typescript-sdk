import * as core from '../../core';
import { SourceReferenceTypeEnum, sourceReferenceTypeEnum } from './SourceReferenceTypeEnum';

/**
 * A field or supplied fact as the source of a form input.
 */
export interface SourceReference {
  /** * `field` - field
   * `fact` - fact */
  type: SourceReferenceTypeEnum;
  /** Page containing the field source. */
  page_ref?: string;
  /** Exact request-local field on the page. */
  ref?: string;
  /** Supplied fact identity. */
  key?: string;
}

/**
 * Cast schema for the SourceReference model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sourceReference = core.cast.identity<SourceReference>();

/**
 * Cast schema for mapping API responses to the SourceReference application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sourceReferenceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'page_ref', 'ref', 'key']);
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
      key: raw['key'],
    };
  },
  ['type'],
);

/**
 * Cast schema for mapping the SourceReference application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sourceReferenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], page_ref: raw['page_ref'], ref: raw['ref'], key: raw['key'] };
  },
  ['type'],
);
