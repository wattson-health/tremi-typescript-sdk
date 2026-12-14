import * as core from '../../core';
import { TremiEnvironmentNameEnum, tremiEnvironmentNameEnum } from './TremiEnvironmentNameEnum';

/**
 * Expose the deployment and its app URL for links into hosted Tremi.
 */
export interface PublicDeployment {
  /** * `local` - Local
   * `staging` - Staging
   * `production` - Production */
  name: TremiEnvironmentNameEnum;
  /** Canonical hosted Tremi frontend URL for links to resources in this deployment. */
  app_url: string;
}

/**
 * Cast schema for the PublicDeployment model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicDeployment = core.cast.identity<PublicDeployment>();

/**
 * Cast schema for mapping API responses to the PublicDeployment application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicDeploymentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'app_url']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, name: raw['name'], app_url: raw['app_url'] };
  },
  ['name', 'app_url'],
);

/**
 * Cast schema for mapping the PublicDeployment application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicDeploymentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { name: raw['name'], app_url: raw['app_url'] };
  },
  ['name', 'app_url'],
);
