import * as core from '../../core';
import {
  StrategyCapabilityProviderProjection,
  strategyCapabilityProviderProjection,
  strategyCapabilityProviderProjectionRequest,
  strategyCapabilityProviderProjectionResponse,
} from './StrategyCapabilityProviderProjection';

export interface StrategyCapabilityProviderListProjection {
  /** Total number of records matching the current query before pagination. */
  count: number;
  /** Entries returned on this page or in the current discovery result. */
  results: StrategyCapabilityProviderProjection[];
}

/**
 * Cast schema for the StrategyCapabilityProviderListProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityProviderListProjection =
  core.cast.identity<StrategyCapabilityProviderListProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityProviderListProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityProviderListProjectionResponse = core.cast.object(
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
            v == null ? v : strategyCapabilityProviderProjectionResponse.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);

/**
 * Cast schema for mapping the StrategyCapabilityProviderListProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityProviderListProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      count: raw['count'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityProviderProjectionRequest.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['count', 'results'],
);
