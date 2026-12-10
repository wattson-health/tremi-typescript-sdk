import * as core from '../../../../core';
import { StrategyConfiguredCapabilityDeployRequest } from '../client/requests/StrategyConfiguredCapabilityDeployRequest';

/**
 * Pin activation to the capability version the user reviewed.

Workflow dependency versions belong to workflow activation, not deployment of
one capability. Omission preserves the existing unversioned deployment API.
 */
export type { StrategyConfiguredCapabilityDeployRequest };

/**
 * Cast schema for the StrategyConfiguredCapabilityDeployRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyConfiguredCapabilityDeployRequest =
  core.cast.identity<StrategyConfiguredCapabilityDeployRequest>();

/**
 * Cast schema for mapping API responses to the StrategyConfiguredCapabilityDeployRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyConfiguredCapabilityDeployRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['expected_version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, expected_version: raw['expected_version'] };
  },
  [],
);

/**
 * Cast schema for mapping the StrategyConfiguredCapabilityDeployRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyConfiguredCapabilityDeployRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { expected_version: raw['expected_version'] };
  },
  [],
);
