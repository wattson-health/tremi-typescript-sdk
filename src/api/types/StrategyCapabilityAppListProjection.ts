import * as core from '../../core';
import {
  StrategyCapabilityAppProjection,
  strategyCapabilityAppProjection,
  strategyCapabilityAppProjectionRequest,
  strategyCapabilityAppProjectionResponse,
} from './StrategyCapabilityAppProjection';

export interface StrategyCapabilityAppListProjection {
  /** Total number of records matching the current query before pagination. */
  count: number;
  /** Total number of provider entries that match the current selection, when available. */
  total_count?: number | null;
  /** Opaque cursor to send with the next provider discovery request. */
  next_cursor?: string | null;
  /** Entries returned on this page or in the current discovery result. */
  results: StrategyCapabilityAppProjection[];
}

/**
 * Cast schema for the StrategyCapabilityAppListProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityAppListProjection =
  core.cast.identity<StrategyCapabilityAppListProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityAppListProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityAppListProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['count', 'total_count', 'next_cursor', 'results']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      count: raw['count'],
      total_count: raw['total_count'],
      next_cursor: raw['next_cursor'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityAppProjectionResponse.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);

/**
 * Cast schema for mapping the StrategyCapabilityAppListProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityAppListProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      count: raw['count'],
      total_count: raw['total_count'],
      next_cursor: raw['next_cursor'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityAppProjectionRequest.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);
