import * as core from '../../core';
import { SecretEnum, secretEnum } from './SecretEnum';
import { OptionsStatusEnum, optionsStatusEnum } from './OptionsStatusEnum';
import {
  StrategyCapabilityOptionProjection,
  strategyCapabilityOptionProjection,
  strategyCapabilityOptionProjectionRequest,
  strategyCapabilityOptionProjectionResponse,
} from './StrategyCapabilityOptionProjection';

export interface StrategyCapabilityPropertyBundleProjection {
  /** Value used when the caller or configured user leaves this field unset. */
  default?: unknown | null;
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  /** Type expected when evaluating or storing this value. */
  value_type: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Whether the user must supply this input or property to finish setup or execution. */
  required?: boolean;
  /** * `False` - False */
  secret?: SecretEnum;
  /** Whether the provider supports looking up choices for this property. */
  options_supported?: boolean;
  /** Whether changing this property requires reloading its dependent configuration or options. */
  reload_on_change?: boolean;
  /** Whether this capability property can be supplied by a run-time value source. */
  runtime_override_supported?: boolean;
  /** * `not_applicable` - not_applicable
   * `resolved` - resolved
   * `requires_configuration` - requires_configuration
   * `unavailable` - unavailable */
  options_status: OptionsStatusEnum;
  /** Available choices that satisfy the current provider configuration and dependencies. */
  options?: StrategyCapabilityOptionProjection[];
}

/**
 * Cast schema for the StrategyCapabilityPropertyBundleProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityPropertyBundleProjection =
  core.cast.identity<StrategyCapabilityPropertyBundleProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityPropertyBundleProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityPropertyBundleProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'default',
      'key',
      'label',
      'value_type',
      'description',
      'required',
      'secret',
      'options_supported',
      'reload_on_change',
      'runtime_override_supported',
      'options_status',
      'options',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      default: raw['default'],
      key: raw['key'],
      label: raw['label'],
      value_type: raw['value_type'],
      description: raw['description'],
      required: raw['required'],
      secret: raw['secret'],
      options_supported: raw['options_supported'],
      reload_on_change: raw['reload_on_change'],
      runtime_override_supported: raw['runtime_override_supported'],
      options_status: raw['options_status'],
      options: Array.isArray(raw['options'])
        ? (raw['options'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityOptionProjectionResponse.parse(v),
          )
        : (raw['options'] as any),
    };
  },
  ['key', 'label', 'value_type', 'options_status'],
);

/**
 * Cast schema for mapping the StrategyCapabilityPropertyBundleProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityPropertyBundleProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      default: raw['default'],
      key: raw['key'],
      label: raw['label'],
      value_type: raw['value_type'],
      description: raw['description'],
      required: raw['required'],
      secret: raw['secret'],
      options_supported: raw['options_supported'],
      reload_on_change: raw['reload_on_change'],
      runtime_override_supported: raw['runtime_override_supported'],
      options_status: raw['options_status'],
      options: Array.isArray(raw['options'])
        ? (raw['options'] as any[]).map((v: any) =>
            v == null ? v : strategyCapabilityOptionProjectionRequest.parse(v),
          )
        : (raw['options'] as any),
    };
  },
  ['key', 'label', 'value_type', 'options_status'],
);
