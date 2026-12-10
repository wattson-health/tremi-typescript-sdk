import * as core from '../../core';

/**
 * Read a frozen built parameter, optionally selecting a property or index.
 */
export interface StrategyComputedParameterActionValueSourceSchema {
  /** Configured identifier of the analysis field to read. */
  parameter_key: string;
  /** Path within a JSON value used to locate a nested field. */
  json_path?: string;
}

/**
 * Cast schema for the StrategyComputedParameterActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyComputedParameterActionValueSourceSchema =
  core.cast.identity<StrategyComputedParameterActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyComputedParameterActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyComputedParameterActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['parameter_key', 'json_path']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, parameter_key: raw['parameter_key'], json_path: raw['json_path'] };
  },
  ['parameter_key'],
);

/**
 * Cast schema for mapping the StrategyComputedParameterActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyComputedParameterActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { parameter_key: raw['parameter_key'], json_path: raw['json_path'] };
  },
  ['parameter_key'],
);
