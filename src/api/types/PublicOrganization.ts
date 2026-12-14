import * as core from '../../core';
import {
  AccessKeyIdentity,
  accessKeyIdentity,
  accessKeyIdentityRequest,
  accessKeyIdentityResponse,
} from './AccessKeyIdentity';
import {
  PublicDeployment,
  publicDeployment,
  publicDeploymentRequest,
  publicDeploymentResponse,
} from './PublicDeployment';

/**
 * Identify the organization authorized by this request.
 */
export interface PublicOrganization {
  /** Stable identifier of the organization that owns the API key. */
  id: string;
  /** Display name configured by the organization. */
  name: string;
  /** Stored time zone name the organization uses for local time, such as US/Eastern. */
  timezone: string;
  /** Describe the key used on the request without exposing its credential. */
  access_key: AccessKeyIdentity;
  /** Expose the deployment and its app URL for links into hosted Tremi. */
  environment: PublicDeployment;
}

/**
 * Cast schema for the PublicOrganization model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicOrganization = core.cast.identity<PublicOrganization>();

/**
 * Cast schema for mapping API responses to the PublicOrganization application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicOrganizationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'name', 'timezone', 'access_key', 'environment']);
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
      timezone: raw['timezone'],
      access_key:
        raw['access_key'] == null
          ? raw['access_key']
          : accessKeyIdentityResponse.parse(raw['access_key']),
      environment:
        raw['environment'] == null
          ? raw['environment']
          : publicDeploymentResponse.parse(raw['environment']),
    };
  },
  ['id', 'name', 'timezone', 'access_key', 'environment'],
);

/**
 * Cast schema for mapping the PublicOrganization application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicOrganizationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      timezone: raw['timezone'],
      access_key:
        raw['access_key'] == null
          ? raw['access_key']
          : accessKeyIdentityRequest.parse(raw['access_key']),
      environment:
        raw['environment'] == null
          ? raw['environment']
          : publicDeploymentRequest.parse(raw['environment']),
    };
  },
  ['id', 'name', 'timezone', 'access_key', 'environment'],
);
