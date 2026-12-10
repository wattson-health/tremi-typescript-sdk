import * as core from '../../core';
import {
  StrategyCapabilityPropertyBundleProjection,
  strategyCapabilityPropertyBundleProjection,
  strategyCapabilityPropertyBundleProjectionRequest,
  strategyCapabilityPropertyBundleProjectionResponse,
} from './StrategyCapabilityPropertyBundleProjection';

export interface StrategyCapabilityConfigurationBundleProjection {
  /** Provider's stable identifier for the action or trigger component. */
  component_key: string;
  /** Exact version of the provider action or trigger definition. */
  component_version: string;
  /** Provider state token that links dependent option lookups to the configuration being edited. */
  configuration_state_id?: string | null;
  /** Total number of records matching the current query before pagination. */
  count: number;
  /** Entries returned on this page or in the current discovery result. */
  results: StrategyCapabilityPropertyBundleProjection[];
}

/**
 * Cast schema for the StrategyCapabilityConfigurationBundleProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityConfigurationBundleProjection =
  core.cast.identity<StrategyCapabilityConfigurationBundleProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityConfigurationBundleProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityConfigurationBundleProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'component_key',
      'component_version',
      'configuration_state_id',
      'count',
      'results',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      component_key: raw['component_key'],
      component_version: raw['component_version'],
      configuration_state_id: raw['configuration_state_id'],
      count: raw['count'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityPropertyBundleProjectionResponse.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['component_key', 'component_version', 'count', 'results'],
);

/**
 * Cast schema for mapping the StrategyCapabilityConfigurationBundleProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityConfigurationBundleProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      component_key: raw['component_key'],
      component_version: raw['component_version'],
      configuration_state_id: raw['configuration_state_id'],
      count: raw['count'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityPropertyBundleProjectionRequest.parse(v),
          )
        : (raw['results'] as any),
    };
  },
  ['component_key', 'component_version', 'count', 'results'],
);
