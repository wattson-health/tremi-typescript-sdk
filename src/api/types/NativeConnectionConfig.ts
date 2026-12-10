import * as core from '../../core';
import {
  NativeConnectionConfigModeEnum,
  nativeConnectionConfigModeEnum,
} from './NativeConnectionConfigModeEnum';
import { PlacementEnum, placementEnum } from './PlacementEnum';
import {
  ApiConfigValidator,
  apiConfigValidator,
  apiConfigValidatorRequest,
  apiConfigValidatorResponse,
} from './ApiConfigValidator';

/**
 * The provider determines which non-secret settings apply.
 */
export interface NativeConnectionConfig {
  /** Required for HTTP. HTTPS scheme and host with optional port, without a path or query. */
  origin?: string;
  /** * `bearer` - bearer
   * `basic` - basic
   * `api_key` - api_key */
  mode?: NativeConnectionConfigModeEnum;
  /** Required for HTTP basic authentication. */
  username?: string;
  /** * `header` - header
   * `query` - query */
  placement?: PlacementEnum;
  /** Name of the HTTP header or query parameter in api_key mode. */
  name?: string;
  /** Required for Autotask. HTTPS REST API root for the account's Autotask zone. */
  api_root_url?: string;
  /** Validate the Strategy copy of the accepted Autotask API configuration. */
  api_config?: ApiConfigValidator;
}

/**
 * Cast schema for the NativeConnectionConfig model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const nativeConnectionConfig = core.cast.identity<NativeConnectionConfig>();

/**
 * Cast schema for mapping API responses to the NativeConnectionConfig application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const nativeConnectionConfigResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'origin',
    'mode',
    'username',
    'placement',
    'name',
    'api_root_url',
    'api_config',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    origin: raw['origin'],
    mode: raw['mode'],
    username: raw['username'],
    placement: raw['placement'],
    name: raw['name'],
    api_root_url: raw['api_root_url'],
    api_config:
      raw['api_config'] == null
        ? raw['api_config']
        : apiConfigValidatorResponse.parse(raw['api_config']),
  };
}, []);

/**
 * Cast schema for mapping the NativeConnectionConfig application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const nativeConnectionConfigRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    origin: raw['origin'],
    mode: raw['mode'],
    username: raw['username'],
    placement: raw['placement'],
    name: raw['name'],
    api_root_url: raw['api_root_url'],
    api_config:
      raw['api_config'] == null
        ? raw['api_config']
        : apiConfigValidatorRequest.parse(raw['api_config']),
  };
}, []);
