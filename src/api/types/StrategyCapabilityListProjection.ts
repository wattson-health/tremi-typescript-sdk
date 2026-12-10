import * as core from '../../core';
import {
  StrategyCapabilityProjection,
  strategyCapabilityProjection,
  strategyCapabilityProjectionRequest,
  strategyCapabilityProjectionResponse,
} from './StrategyCapabilityProjection';

export interface StrategyCapabilityListProjection {
  /** Total number of records matching the current query before pagination. */
  count: number;
  /** Entries returned on this page or in the current discovery result. */
  results: StrategyCapabilityProjection[];
}

/**
 * Cast schema for the StrategyCapabilityListProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityListProjection =
  core.cast.identity<StrategyCapabilityListProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityListProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityListProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['count', 'results']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      count: raw['count'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityProjectionResponse.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);

/**
 * Cast schema for mapping the StrategyCapabilityListProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityListProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      count: raw['count'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityProjectionRequest.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);
