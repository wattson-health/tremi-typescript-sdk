import * as core from '../../core';
import { FieldSourceType, fieldSourceType } from './FieldSourceType';

/**
 * One page-qualified source field.
 */
export interface FieldSource {
  /** Included page reference. */
  page_ref: string;
  /** Local reference on the specified page. */
  ref: string;
  /** Page field source. */
  type: 'field';
}

export namespace FieldSource {
  export type Type = FieldSourceType;
  export const Type = FieldSourceType;
}

/**
 * Cast schema for the FieldSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const fieldSource = core.cast.identity<FieldSource>();

/**
 * Cast schema for mapping API responses to the FieldSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const fieldSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['page_ref', 'ref', 'type']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, page_ref: raw['page_ref'], ref: raw['ref'], type: raw['type'] };
  },
  ['page_ref', 'ref', 'type'],
);

/**
 * Cast schema for mapping the FieldSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const fieldSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { page_ref: raw['page_ref'], ref: raw['ref'], type: raw['type'] };
  },
  ['page_ref', 'ref', 'type'],
);
