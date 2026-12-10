import * as core from '../../../../core';
import {
  PublicConfiguredCapabilityKindEnum,
  publicConfiguredCapabilityKindEnum,
} from '../../../types/PublicConfiguredCapabilityKindEnum';
import {
  PublicConfiguredCapabilityStatusEnum,
  publicConfiguredCapabilityStatusEnum,
} from '../../../types/PublicConfiguredCapabilityStatusEnum';
import { PatchedPublicConfiguredCapability } from '../client/requests/PatchedPublicConfiguredCapability';

/**
 * Discover or configure a reusable component without exposing provider receipts.
 */
export type { PatchedPublicConfiguredCapability };

/**
 * Cast schema for the PatchedPublicConfiguredCapability model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const patchedPublicConfiguredCapability =
  core.cast.identity<PatchedPublicConfiguredCapability>();

/**
 * Cast schema for mapping API responses to the PatchedPublicConfiguredCapability application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const patchedPublicConfiguredCapabilityResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'id',
    'connection',
    'provider',
    'name',
    'description',
    'kind',
    'status',
    'version',
    'app_key',
    'app_name',
    'component_key',
    'component_name',
    'component_version',
    'configured_properties',
    'configured_property_labels',
    'configuration_state_id',
    'activation_error_code',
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
    connection: raw['connection'],
    provider: raw['provider'],
    name: raw['name'],
    description: raw['description'],
    kind: raw['kind'],
    status: raw['status'],
    version: raw['version'],
    app_key: raw['app_key'],
    app_name: raw['app_name'],
    component_key: raw['component_key'],
    component_name: raw['component_name'],
    component_version: raw['component_version'],
    configured_properties: raw['configured_properties'],
    configured_property_labels: raw['configured_property_labels'],
    configuration_state_id: raw['configuration_state_id'],
    activation_error_code: raw['activation_error_code'],
  };
}, []);

/**
 * Cast schema for mapping the PatchedPublicConfiguredCapability application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const patchedPublicConfiguredCapabilityRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    id: raw['id'],
    connection: raw['connection'],
    provider: raw['provider'],
    name: raw['name'],
    description: raw['description'],
    kind: raw['kind'],
    status: raw['status'],
    version: raw['version'],
    app_key: raw['app_key'],
    app_name: raw['app_name'],
    component_key: raw['component_key'],
    component_name: raw['component_name'],
    component_version: raw['component_version'],
    configured_properties: raw['configured_properties'],
    configured_property_labels: raw['configured_property_labels'],
    configuration_state_id: raw['configuration_state_id'],
    activation_error_code: raw['activation_error_code'],
  };
}, []);
