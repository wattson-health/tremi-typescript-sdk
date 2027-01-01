import * as core from '../../core';

/**
 * A proposed reusable placeholder.
 */
export interface NewInput {
  /** Unique placeholder key. */
  key: string;
  /** Input label. */
  label: string;
  /** Input help text. */
  description: string;
}

/**
 * Cast schema for the NewInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const newInput = core.cast.identity<NewInput>();

/**
 * Cast schema for mapping API responses to the NewInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const newInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'label', 'description']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], label: raw['label'], description: raw['description'] };
  },
  ['key', 'label', 'description'],
);

/**
 * Cast schema for mapping the NewInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const newInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], label: raw['label'], description: raw['description'] };
  },
  ['key', 'label', 'description'],
);
