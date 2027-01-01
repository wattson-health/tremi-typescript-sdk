import * as core from '../../core';

/**
 * An explicitly provided piece of business context.
 */
export interface BusinessFact {
  /** Caller-defined fact identity, unique within the case. */
  key: string;
  /** Supplied business value. Empty text is distinct from omission. */
  value: string;
}

/**
 * Cast schema for the BusinessFact model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const businessFact = core.cast.identity<BusinessFact>();

/**
 * Cast schema for mapping API responses to the BusinessFact application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const businessFactResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'value']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], value: raw['value'] };
  },
  ['key', 'value'],
);

/**
 * Cast schema for mapping the BusinessFact application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const businessFactRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], value: raw['value'] };
  },
  ['key', 'value'],
);
