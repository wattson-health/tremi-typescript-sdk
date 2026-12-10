import * as core from '../../../../core';
import { StrategyActivationRequest } from '../client/requests/StrategyActivationRequest';

/**
 * Pin the workflow and exact dependency versions approved for activation.
 */
export type { StrategyActivationRequest };

/**
 * Cast schema for the StrategyActivationRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActivationRequest = core.cast.identity<StrategyActivationRequest>();

/**
 * Cast schema for mapping API responses to the StrategyActivationRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActivationRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['expected_version', 'dependency_versions']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    expected_version: raw['expected_version'],
    dependency_versions: raw['dependency_versions'],
  };
}, []);

/**
 * Cast schema for mapping the StrategyActivationRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActivationRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    expected_version: raw['expected_version'],
    dependency_versions: raw['dependency_versions'],
  };
}, []);
