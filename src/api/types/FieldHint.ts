import * as core from '../../core';

/**
 * A confirmed learned relationship shared only by explicit opt-in.
 */
export interface FieldHint {
  /** Approved workflow field key. */
  key: string;
  /** Confirmed label only. Never include its mapped value. */
  label: string;
}

/**
 * Cast schema for the FieldHint model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const fieldHint = core.cast.identity<FieldHint>();

/**
 * Cast schema for mapping API responses to the FieldHint application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const fieldHintResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'label']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], label: raw['label'] };
  },
  ['key', 'label'],
);

/**
 * Cast schema for mapping the FieldHint application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const fieldHintRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], label: raw['label'] };
  },
  ['key', 'label'],
);
