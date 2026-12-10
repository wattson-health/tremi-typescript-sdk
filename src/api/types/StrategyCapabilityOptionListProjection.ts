import * as core from '../../core';
import {
  StrategyCapabilityOptionProjection,
  strategyCapabilityOptionProjection,
  strategyCapabilityOptionProjectionRequest,
  strategyCapabilityOptionProjectionResponse,
} from './StrategyCapabilityOptionProjection';

export interface StrategyCapabilityOptionListProjection {
  /** Total number of records matching the current query before pagination. */
  count: number;
  /** Entries returned on this page or in the current discovery result. */
  results: StrategyCapabilityOptionProjection[];
}

/**
 * Cast schema for the StrategyCapabilityOptionListProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityOptionListProjection =
  core.cast.identity<StrategyCapabilityOptionListProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityOptionListProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityOptionListProjectionResponse = core.cast.object(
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
            v == null ? v : strategyCapabilityOptionProjectionResponse.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);

/**
 * Cast schema for mapping the StrategyCapabilityOptionListProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityOptionListProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      count: raw['count'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityOptionProjectionRequest.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);
