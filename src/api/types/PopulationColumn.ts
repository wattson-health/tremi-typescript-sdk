import * as core from '../../core';
import {
  ColumnSource,
  columnSource,
  columnSourceRequest,
  columnSourceResponse,
} from './ColumnSource';

/**
 * One association for the whole collection.
 */
export interface PopulationColumn {
  /** Input key mapped to this column. */
  key: string;
  /** Column identity anchored to its owning collection and page. */
  source: ColumnSource;
  /** Whether this offer requires closer review. */
  uncertain: boolean;
  /** Explanation when supplied. */
  reason?: string | null;
  /** User-facing indication of a confirmed relationship. */
  saved?: boolean | null;
}

/**
 * Cast schema for the PopulationColumn model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationColumn = core.cast.identity<PopulationColumn>();

/**
 * Cast schema for mapping API responses to the PopulationColumn application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationColumnResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'source', 'uncertain', 'reason', 'saved']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : columnSourceResponse.parse(raw['source']),
      uncertain: raw['uncertain'],
      reason: raw['reason'],
      saved: raw['saved'],
    };
  },
  ['key', 'source', 'uncertain'],
);

/**
 * Cast schema for mapping the PopulationColumn application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationColumnRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : columnSourceRequest.parse(raw['source']),
      uncertain: raw['uncertain'],
      reason: raw['reason'],
      saved: raw['saved'],
    };
  },
  ['key', 'source', 'uncertain'],
);
