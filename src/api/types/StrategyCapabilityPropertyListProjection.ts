import * as core from '../../core';
import {
  StrategyCapabilityPropertyProjection,
  strategyCapabilityPropertyProjection,
  strategyCapabilityPropertyProjectionRequest,
  strategyCapabilityPropertyProjectionResponse,
} from './StrategyCapabilityPropertyProjection';

export interface StrategyCapabilityPropertyListProjection {
  /** Total number of records matching the current query before pagination. */
  count: number;
  /** Entries returned on this page or in the current discovery result. */
  results: StrategyCapabilityPropertyProjection[];
}

/**
 * Cast schema for the StrategyCapabilityPropertyListProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityPropertyListProjection =
  core.cast.identity<StrategyCapabilityPropertyListProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityPropertyListProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityPropertyListProjectionResponse = core.cast.object(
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
            v == null ? v : strategyCapabilityPropertyProjectionResponse.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);

/**
 * Cast schema for mapping the StrategyCapabilityPropertyListProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityPropertyListProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      count: raw['count'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityPropertyProjectionRequest.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);
