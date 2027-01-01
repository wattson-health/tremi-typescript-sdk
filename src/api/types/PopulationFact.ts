import * as core from '../../core';

/**
 * A supplied fact descriptor without its browser-private value.
 */
export interface PopulationFact {
  /** Unique supplied fact identity. */
  key: string;
  /** Approved human-readable fact label. */
  label: string;
  /** Exact owning form row for a record-specific fact. Unqualified facts can only be used on a non-record form. */
  row_ref?: string;
}

/**
 * Cast schema for the PopulationFact model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationFact = core.cast.identity<PopulationFact>();

/**
 * Cast schema for mapping API responses to the PopulationFact application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationFactResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'label', 'row_ref']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], label: raw['label'], row_ref: raw['row_ref'] };
  },
  ['key', 'label'],
);

/**
 * Cast schema for mapping the PopulationFact application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationFactRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], label: raw['label'], row_ref: raw['row_ref'] };
  },
  ['key', 'label'],
);
