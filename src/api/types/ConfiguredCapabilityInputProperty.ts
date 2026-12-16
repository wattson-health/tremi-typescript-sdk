import * as core from '../../core';

/**
 * Describe one provider field without exposing its saved or default value.
 */
export interface ConfiguredCapabilityInputProperty {
  /** Exact provider property name used in input_mapping. */
  key: string;
  /** Human-readable field label supplied by the provider. */
  label: string;
  /** Provider value type. A suffix of [] denotes an array of the given item type. */
  value_type: string;
  /** Whether the provider requires a value from configuration, a default, or a mapping. */
  required: boolean;
  /** Whether the provider treats the saved property as populated. */
  has_saved_value: boolean;
  /** Whether a provider default supplies a value when this property is absent from saved settings. */
  has_default: boolean;
  /** Whether discovery recommends using this property as a per-run mapping destination. */
  runtime_override_supported: boolean;
  /** Whether changing this saved selector can change the list of available properties. */
  reload_on_change: boolean;
}

/**
 * Cast schema for the ConfiguredCapabilityInputProperty model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configuredCapabilityInputProperty =
  core.cast.identity<ConfiguredCapabilityInputProperty>();

/**
 * Cast schema for mapping API responses to the ConfiguredCapabilityInputProperty application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configuredCapabilityInputPropertyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'label',
      'value_type',
      'required',
      'has_saved_value',
      'has_default',
      'runtime_override_supported',
      'reload_on_change',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      label: raw['label'],
      value_type: raw['value_type'],
      required: raw['required'],
      has_saved_value: raw['has_saved_value'],
      has_default: raw['has_default'],
      runtime_override_supported: raw['runtime_override_supported'],
      reload_on_change: raw['reload_on_change'],
    };
  },
  [
    'key',
    'label',
    'value_type',
    'required',
    'has_saved_value',
    'has_default',
    'runtime_override_supported',
    'reload_on_change',
  ],
);

/**
 * Cast schema for mapping the ConfiguredCapabilityInputProperty application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configuredCapabilityInputPropertyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      label: raw['label'],
      value_type: raw['value_type'],
      required: raw['required'],
      has_saved_value: raw['has_saved_value'],
      has_default: raw['has_default'],
      runtime_override_supported: raw['runtime_override_supported'],
      reload_on_change: raw['reload_on_change'],
    };
  },
  [
    'key',
    'label',
    'value_type',
    'required',
    'has_saved_value',
    'has_default',
    'runtime_override_supported',
    'reload_on_change',
  ],
);
