import * as core from '../../core';

export interface StrategyCapabilityAppProjection {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** URL of the app's or provider's logo, when available. */
  logo_url?: string;
}

/**
 * Cast schema for the StrategyCapabilityAppProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityAppProjection =
  core.cast.identity<StrategyCapabilityAppProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityAppProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityAppProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'name', 'description', 'logo_url']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      name: raw['name'],
      description: raw['description'],
      logo_url: raw['logo_url'],
    };
  },
  ['key', 'name'],
);

/**
 * Cast schema for mapping the StrategyCapabilityAppProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityAppProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      name: raw['name'],
      description: raw['description'],
      logo_url: raw['logo_url'],
    };
  },
  ['key', 'name'],
);
