import * as core from '../../core';

/**
 * Selected rendered text and its optional source.
 */
export interface PageSelection {
  /** Exact selected text. */
  text: string;
  /** Node containing the selection, if known. */
  ref?: string;
}

/**
 * Cast schema for the PageSelection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pageSelection = core.cast.identity<PageSelection>();

/**
 * Cast schema for mapping API responses to the PageSelection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pageSelectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['text', 'ref']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, text: raw['text'], ref: raw['ref'] };
  },
  ['text'],
);

/**
 * Cast schema for mapping the PageSelection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pageSelectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { text: raw['text'], ref: raw['ref'] };
  },
  ['text'],
);
