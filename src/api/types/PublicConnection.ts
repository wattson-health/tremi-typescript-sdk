import * as core from '../../core';
import { ProviderEnum, providerEnum } from './ProviderEnum';
import { EnvironmentEnum, environmentEnum } from './EnvironmentEnum';
import {
  PublicConnectionStatusEnum,
  publicConnectionStatusEnum,
} from './PublicConnectionStatusEnum';

/**
 * Expose connection references, validation state and supported callback addresses.
 */
export interface PublicConnection {
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Organization-visible name distinguishing this provider account. */
  name?: string;
  /** * `autotask` - Autotask
   * `http` - HTTP request
   * `pipedream` - Pipedream
   * `retell` - Retell
   * `sendgrid` - SendGrid
   * `twilio` - Twilio */
  provider: ProviderEnum;
  /** * `production` - Production
   * `test` - Test */
  environment: EnvironmentEnum;
  /** * `pending` - Pending
   * `active` - Active
   * `error` - Error
   * `disabled` - Disabled
   * `archived` - Archived */
  status: PublicConnectionStatusEnum;
  /** Provider-stable application identifier, when applicable. */
  external_app_key?: string;
  /** Frozen display name for the connected provider application. */
  external_app_name?: string;
  /** Provider-stable account identifier for this authorization. */
  external_account_id?: string;
  /** When Wattson most recently validated this connection. */
  validated_at?: string | null;
  /** Stable non-secret code for the latest connection error. */
  error_code?: string;
  /** Callback URL to register in Twilio or Retell so incoming events reach this connection. Null for providers without this callback. */
  webhook_url?: string | null;
}

/**
 * Cast schema for the PublicConnection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicConnection = core.cast.identity<PublicConnection>();

/**
 * Cast schema for mapping API responses to the PublicConnection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicConnectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'provider',
      'environment',
      'status',
      'external_app_key',
      'external_app_name',
      'external_account_id',
      'validated_at',
      'error_code',
      'webhook_url',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      name: raw['name'],
      provider: raw['provider'],
      environment: raw['environment'],
      status: raw['status'],
      external_app_key: raw['external_app_key'],
      external_app_name: raw['external_app_name'],
      external_account_id: raw['external_account_id'],
      validated_at: raw['validated_at'],
      error_code: raw['error_code'],
      webhook_url: raw['webhook_url'],
    };
  },
  ['provider', 'environment', 'status'],
);

/**
 * Cast schema for mapping the PublicConnection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicConnectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      provider: raw['provider'],
      environment: raw['environment'],
      status: raw['status'],
      external_app_key: raw['external_app_key'],
      external_app_name: raw['external_app_name'],
      external_account_id: raw['external_account_id'],
      validated_at: raw['validated_at'],
      error_code: raw['error_code'],
      webhook_url: raw['webhook_url'],
    };
  },
  ['provider', 'environment', 'status'],
);
