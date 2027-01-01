import * as core from '../../core';

/**
 * A portable qualified observation reference.
 */
export interface NodeReference {
  /** Included page reference. */
  page_ref: string;
  /** Local reference on the specified page. */
  ref: string;
}

/**
 * Cast schema for the NodeReference model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const nodeReference = core.cast.identity<NodeReference>();

/**
 * Cast schema for mapping API responses to the NodeReference application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const nodeReferenceResponse = core.cast.object(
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
 * Cast schema for mapping the NodeReference application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const nodeReferenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { page_ref: raw['page_ref'], ref: raw['ref'] };
  },
  ['page_ref', 'ref'],
);
