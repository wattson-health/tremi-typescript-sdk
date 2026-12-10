import * as core from '../../../../core';
import {
  PublicConnectionCreateProviderEnum,
  publicConnectionCreateProviderEnum,
} from '../../../types/PublicConnectionCreateProviderEnum';
import { EnvironmentEnum, environmentEnum } from '../../../types/EnvironmentEnum';
import {
  NativeConnectionConfig,
  nativeConnectionConfig,
  nativeConnectionConfigRequest,
  nativeConnectionConfigResponse,
} from '../../../types/NativeConnectionConfig';

/**
 * Create pending, directly managed connections from non-secret configuration.
 */
export interface PublicConnectionCreate {
  /** Organization-visible name distinguishing this provider account. */
  name: string;
  /** * `autotask` - Autotask
   * `http` - HTTP request
   * `retell` - Retell
   * `sendgrid` - SendGrid
   * `twilio` - Twilio */
  provider: PublicConnectionCreateProviderEnum;
  /** * `production` - Production
   * `test` - Test */
  environment?: EnvironmentEnum;
  /** Provider account identity. For Twilio, supply the Account SID. For Autotask, supply the API username. Retell, SendGrid, and HTTP can generate a local connection identity when this field is omitted. */
  external_account_id?: string;
  /** For Autotask, the API user's integration tracking identifier. Set the API user's secret separately using the connection credential endpoint. */
  external_app_key?: string;
  /** The provider determines which non-secret settings apply. */
  config?: NativeConnectionConfig;
}

/**
 * Cast schema for the PublicConnectionCreate model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicConnectionCreate = core.cast.identity<PublicConnectionCreate>();

/**
 * Cast schema for mapping API responses to the PublicConnectionCreate application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicConnectionCreateResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'name',
      'provider',
      'environment',
      'external_account_id',
      'external_app_key',
      'config',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      name: raw['name'],
      provider: raw['provider'],
      environment: raw['environment'],
      external_account_id: raw['external_account_id'],
      external_app_key: raw['external_app_key'],
      config:
        raw['config'] == null ? raw['config'] : nativeConnectionConfigResponse.parse(raw['config']),
    };
  },
  ['name', 'provider'],
);

/**
 * Cast schema for mapping the PublicConnectionCreate application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicConnectionCreateRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      provider: raw['provider'],
      environment: raw['environment'],
      external_account_id: raw['external_account_id'],
      external_app_key: raw['external_app_key'],
      config:
        raw['config'] == null ? raw['config'] : nativeConnectionConfigRequest.parse(raw['config']),
    };
  },
  ['name', 'provider'],
);
