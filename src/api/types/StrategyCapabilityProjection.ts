import * as core from '../../core';
import { Kind0FbEnum, kind0FbEnum } from './Kind0FbEnum';
import {
  RequiredDispatchChannelsAnyOfEnum,
  requiredDispatchChannelsAnyOfEnum,
} from './RequiredDispatchChannelsAnyOfEnum';

export interface StrategyCapabilityProjection {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Version number of the selected configuration, component, or recipe. */
  version: string;
  /** * `action` - action
   * `event` - event */
  kind: Kind0FbEnum;
  /** Stable app identifier returned by the provider's app catalog. */
  app_key: string;
  /** Name of the app that supplies this action or trigger. */
  app_name: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Communication channels of which at least one must be available for compatibility. */
  required_dispatch_channels_any_of?: RequiredDispatchChannelsAnyOfEnum[];
}

/**
 * Cast schema for the StrategyCapabilityProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityProjection = core.cast.identity<StrategyCapabilityProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'name',
      'version',
      'kind',
      'app_key',
      'app_name',
      'description',
      'required_dispatch_channels_any_of',
    ]);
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
      version: raw['version'],
      kind: raw['kind'],
      app_key: raw['app_key'],
      app_name: raw['app_name'],
      description: raw['description'],
      required_dispatch_channels_any_of: raw['required_dispatch_channels_any_of'],
    };
  },
  ['key', 'name', 'version', 'kind', 'app_key', 'app_name'],
);

/**
 * Cast schema for mapping the StrategyCapabilityProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      name: raw['name'],
      version: raw['version'],
      kind: raw['kind'],
      app_key: raw['app_key'],
      app_name: raw['app_name'],
      description: raw['description'],
      required_dispatch_channels_any_of: raw['required_dispatch_channels_any_of'],
    };
  },
  ['key', 'name', 'version', 'kind', 'app_key', 'app_name'],
);
