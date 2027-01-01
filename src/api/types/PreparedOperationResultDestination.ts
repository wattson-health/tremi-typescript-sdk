import * as core from '../../core';

/**
 * Suggested editable internal target. Null permits manual copying.
 */
export interface PreparedOperationResultDestination {
  /** Included page reference. */
  page_ref: string;
  /** Local reference on the specified page. */
  ref: string;
}

/**
 * Cast schema for the PreparedOperationResultDestination model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const preparedOperationResultDestination =
  core.cast.identity<PreparedOperationResultDestination>();

/**
 * Cast schema for mapping API responses to the PreparedOperationResultDestination application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const preparedOperationResultDestinationResponse = core.cast.object(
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
 * Cast schema for mapping the PreparedOperationResultDestination application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const preparedOperationResultDestinationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { page_ref: raw['page_ref'], ref: raw['ref'] };
  },
  ['page_ref', 'ref'],
);
