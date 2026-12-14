import * as core from '../../core';
import { ScopeEnum, scopeEnum } from './ScopeEnum';

/**
 * Describe the key used on the request without exposing its credential.
 */
export interface AccessKeyIdentity {
  /** Label assigned to this key in organization settings. */
  name: string;
  /** * `read` - Read
   * `read_run` - Read/Run
   * `read_run_create` - Read/Run/Create */
  scope: ScopeEnum;
  /** Instant at which this key stops authenticating, or null if it has no expiry. */
  expires_at: string | null;
}

/**
 * Cast schema for the AccessKeyIdentity model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const accessKeyIdentity = core.cast.identity<AccessKeyIdentity>();

/**
 * Cast schema for mapping API responses to the AccessKeyIdentity application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const accessKeyIdentityResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'scope', 'expires_at']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, name: raw['name'], scope: raw['scope'], expires_at: raw['expires_at'] };
  },
  ['name', 'scope', 'expires_at'],
);

/**
 * Cast schema for mapping the AccessKeyIdentity application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const accessKeyIdentityRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { name: raw['name'], scope: raw['scope'], expires_at: raw['expires_at'] };
  },
  ['name', 'scope', 'expires_at'],
);
