import * as core from '../../core';

/**
 * Read one saved workflow value from the acknowledged merged snapshot.
 */
export interface StrategyMergedAnalysisParameterActionValueSourceSchema {
  /** Configured identifier of the analysis field to read. */
  parameter_key: string;
}

/**
 * Cast schema for the StrategyMergedAnalysisParameterActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyMergedAnalysisParameterActionValueSourceSchema =
  core.cast.identity<StrategyMergedAnalysisParameterActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyMergedAnalysisParameterActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisParameterActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['parameter_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, parameter_key: raw['parameter_key'] };
  },
  ['parameter_key'],
);

/**
 * Cast schema for mapping the StrategyMergedAnalysisParameterActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisParameterActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { parameter_key: raw['parameter_key'] };
  },
  ['parameter_key'],
);
