import * as core from '../../core';
import {
  PublicAutomationRun,
  publicAutomationRun,
  publicAutomationRunRequest1,
  publicAutomationRunResponse,
} from './PublicAutomationRun';

export interface PaginatedPublicAutomationRunList {
  /** Total number of records matching the current query before pagination. */
  count: number;
  /** URL of the next matching page. Null on the last page. */
  next?: string | null;
  /** URL of the preceding matching page. Null on the first page. */
  previous?: string | null;
  /** Entries returned on this page or in the current discovery result. */
  results: PublicAutomationRun[];
}

/**
 * Cast schema for the PaginatedPublicAutomationRunList model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const paginatedPublicAutomationRunList =
  core.cast.identity<PaginatedPublicAutomationRunList>();

/**
 * Cast schema for mapping API responses to the PaginatedPublicAutomationRunList application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const paginatedPublicAutomationRunListResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['count', 'next', 'previous', 'results']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      count: raw['count'],
      next: raw['next'],
      previous: raw['previous'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : publicAutomationRunResponse.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);

/**
 * Cast schema for mapping the PaginatedPublicAutomationRunList application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const paginatedPublicAutomationRunListRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      count: raw['count'],
      next: raw['next'],
      previous: raw['previous'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : publicAutomationRunRequest1.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);
