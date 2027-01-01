import * as core from '../../core';

/**
 * Editable destination or null.
 */
export interface MatchOperationResultDestination {
  /** Included page reference. */
  page_ref: string;
  /** Local reference on the specified page. */
  ref: string;
}

/**
 * Cast schema for the MatchOperationResultDestination model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const matchOperationResultDestination =
  core.cast.identity<MatchOperationResultDestination>();

/**
 * Cast schema for mapping API responses to the MatchOperationResultDestination application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const matchOperationResultDestinationResponse = core.cast.object(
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
 * Cast schema for mapping the MatchOperationResultDestination application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const matchOperationResultDestinationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { page_ref: raw['page_ref'], ref: raw['ref'] };
  },
  ['page_ref', 'ref'],
);
