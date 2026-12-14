import * as core from '../../../../core';
import {
  PublicConfiguredCapabilityKindEnum,
  publicConfiguredCapabilityKindEnum,
} from '../../../types/PublicConfiguredCapabilityKindEnum';
import { PatchedPublicConfiguredCapabilityRequest } from '../client/requests/PatchedPublicConfiguredCapabilityRequest';

/**
 * Describe authored provider configuration fields for a reusable capability.
 */
export type { PatchedPublicConfiguredCapabilityRequest };

/**
 * Cast schema for the PatchedPublicConfiguredCapabilityRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const patchedPublicConfiguredCapabilityRequest =
  core.cast.identity<PatchedPublicConfiguredCapabilityRequest>();

/**
 * Cast schema for mapping API responses to the PatchedPublicConfiguredCapabilityRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const patchedPublicConfiguredCapabilityRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'connection',
      'name',
      'description',
      'kind',
      'app_key',
      'app_name',
      'component_key',
      'component_name',
      'component_version',
      'configured_properties',
      'configured_property_labels',
      'configuration_state_id',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      connection: raw['connection'],
      name: raw['name'],
      description: raw['description'],
      kind: raw['kind'],
      app_key: raw['app_key'],
      app_name: raw['app_name'],
      component_key: raw['component_key'],
      component_name: raw['component_name'],
      component_version: raw['component_version'],
      configured_properties: raw['configured_properties'],
      configured_property_labels: raw['configured_property_labels'],
      configuration_state_id: raw['configuration_state_id'],
    };
  },
  [],
);

/**
 * Cast schema for mapping the PatchedPublicConfiguredCapabilityRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const patchedPublicConfiguredCapabilityRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    connection: raw['connection'],
    name: raw['name'],
    description: raw['description'],
    kind: raw['kind'],
    app_key: raw['app_key'],
    app_name: raw['app_name'],
    component_key: raw['component_key'],
    component_name: raw['component_name'],
    component_version: raw['component_version'],
    configured_properties: raw['configured_properties'],
    configured_property_labels: raw['configured_property_labels'],
    configuration_state_id: raw['configuration_state_id'],
  };
}, []);
