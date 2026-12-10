import * as core from '../../core';

export interface StrategyCapabilityProviderProjection {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
}

/**
 * Cast schema for the StrategyCapabilityProviderProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityProviderProjection =
  core.cast.identity<StrategyCapabilityProviderProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityProviderProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityProviderProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'name', 'description']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], name: raw['name'], description: raw['description'] };
  },
  ['key', 'name'],
);

/**
 * Cast schema for mapping the StrategyCapabilityProviderProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityProviderProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], name: raw['name'], description: raw['description'] };
  },
  ['key', 'name'],
);
