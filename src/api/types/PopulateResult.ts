import * as core from '../../core';
import {
  PopulationColumn,
  populationColumn,
  populationColumnRequest,
  populationColumnResponse,
} from './PopulationColumn';
import {
  PopulationRow,
  populationRow,
  populationRowRequest,
  populationRowResponse,
} from './PopulationRow';

/**
 * Compact collection associations or per-row form offers, without record values.
 */
export interface PopulateResult {
  /** Collection preview associations. Empty for form scope. */
  columns: PopulationColumn[];
  /** Form rows in request order. Empty for collection preview. */
  rows: PopulationRow[];
}

/**
 * Cast schema for the PopulateResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populateResult = core.cast.identity<PopulateResult>();

/**
 * Cast schema for mapping API responses to the PopulateResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populateResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['columns', 'rows']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      columns: Array.isArray(raw['columns'])
        ? (raw['columns'] as any[]).map((v: any) =>
            v == null ? v : populationColumnResponse.parse(v),
          )
        : (raw['columns'] as any),
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) => (v == null ? v : populationRowResponse.parse(v)))
        : (raw['rows'] as any),
    };
  },
  ['columns', 'rows'],
);

/**
 * Cast schema for mapping the PopulateResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populateResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      columns: Array.isArray(raw['columns'])
        ? (raw['columns'] as any[]).map((v: any) =>
            v == null ? v : populationColumnRequest.parse(v),
          )
        : (raw['columns'] as any),
      rows: Array.isArray(raw['rows'])
        ? (raw['rows'] as any[]).map((v: any) => (v == null ? v : populationRowRequest.parse(v)))
        : (raw['rows'] as any),
    };
  },
  ['columns', 'rows'],
);
