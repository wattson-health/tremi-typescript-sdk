import * as core from '../../core';

export interface StrategyCapabilityOptionProjection {
  /** Value supplied for this field, interpreted according to its declared type. */
  value?: unknown;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
}

/**
 * Cast schema for the StrategyCapabilityOptionProjection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCapabilityOptionProjection =
  core.cast.identity<StrategyCapabilityOptionProjection>();

/**
 * Cast schema for mapping API responses to the StrategyCapabilityOptionProjection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCapabilityOptionProjectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['value', 'label', 'description']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      value: raw['value'],
      label: raw['label'],
      description: raw['description'],
    };
  },
  ['label'],
);

/**
 * Cast schema for mapping the StrategyCapabilityOptionProjection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCapabilityOptionProjectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { value: raw['value'], label: raw['label'], description: raw['description'] };
  },
  ['label'],
);
