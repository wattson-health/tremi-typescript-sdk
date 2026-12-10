import * as core from '../../core';
import {
  PublicConfiguredCapabilityKindEnum,
  publicConfiguredCapabilityKindEnum,
} from './PublicConfiguredCapabilityKindEnum';
import {
  PublicConfiguredCapabilityStatusEnum,
  publicConfiguredCapabilityStatusEnum,
} from './PublicConfiguredCapabilityStatusEnum';

/**
 * Discover or configure a reusable component without exposing provider receipts.
 */
export interface PublicConfiguredCapability {
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Authorized provider account used by this capability. */
  connection: string;
  /** Integration that owns the selected app, account or component. */
  provider?: string;
  /** Organization-visible name used in Strategy capability selectors. */
  name: string;
  /** Optional explanation of the external event or action. */
  description?: string;
  /** * `event` - Event
   * `action` - Action */
  kind: PublicConfiguredCapabilityKindEnum;
  /** * `draft` - Draft
   * `active` - Active
   * `disabled` - Disabled
   * `archived` - Archived */
  status: PublicConfiguredCapabilityStatusEnum;
  /** Monotonic provider-configuration version managed by the model manager. */
  version?: number;
  /** Provider-stable application identifier. */
  app_key: string;
  /** Provider application display name captured during authoring. */
  app_name: string;
  /** Provider-stable event or action component identifier. */
  component_key: string;
  /** Provider component display name captured during authoring. */
  component_name: string;
  /** Exact provider component version configured for deployment. */
  component_version: string;
  /** Values supplied for the selected component's configurable properties. */
  configured_properties?: Record<string, unknown>;
  /** Display labels saved for the selected option values. */
  configured_property_labels?: Record<string, string>;
  /** Provider state token that links dependent option lookups to the configuration being edited. */
  configuration_state_id?: string;
  /** Stable non-secret code for the latest deployment failure. */
  activation_error_code?: string;
}

/**
 * Cast schema for the PublicConfiguredCapability model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicConfiguredCapability = core.cast.identity<PublicConfiguredCapability>();

/**
 * Cast schema for mapping API responses to the PublicConfiguredCapability application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicConfiguredCapabilityResponse = core.cast.object(
  (raw: any): any => {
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
  },
  [
    'connection',
    'name',
    'kind',
    'status',
    'app_key',
    'app_name',
    'component_key',
    'component_name',
    'component_version',
  ],
);

/**
 * Cast schema for mapping the PublicConfiguredCapability application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicConfiguredCapabilityRequest = core.cast.object(
  (raw: any): any => {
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
  },
  [
    'connection',
    'name',
    'kind',
    'status',
    'app_key',
    'app_name',
    'component_key',
    'component_name',
    'component_version',
  ],
);
