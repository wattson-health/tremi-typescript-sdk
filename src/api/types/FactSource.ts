import * as core from '../../core';
import { FactSourceType, factSourceType } from './FactSourceType';

/**
 * A supplied fact, distinct from page observations.
 */
export interface FactSource {
  /** Supplied business fact. */
  type: 'fact';
  /** Exact request-local fact key. */
  key: string;
}

export namespace FactSource {
  export type Type = FactSourceType;
  export const Type = FactSourceType;
}

/**
 * Cast schema for the FactSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const factSource = core.cast.identity<FactSource>();

/**
 * Cast schema for mapping API responses to the FactSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const factSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, type: raw['type'], key: raw['key'] };
  },
  ['type', 'key'],
);

/**
 * Cast schema for mapping the FactSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const factSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], key: raw['key'] };
  },
  ['type', 'key'],
);
