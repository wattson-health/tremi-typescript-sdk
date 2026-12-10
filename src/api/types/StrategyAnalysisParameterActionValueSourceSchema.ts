import * as core from '../../core';

/**
 * Read a corrected field from the latest analyzed conversation of a step.
 */
export interface StrategyAnalysisParameterActionValueSourceSchema {
  /** Stable key for the outreach step that owns this attempt or rule. */
  step_key: string;
  /** Configured identifier of the analysis field to read. */
  parameter_key: string;
}

/**
 * Cast schema for the StrategyAnalysisParameterActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisParameterActionValueSourceSchema =
  core.cast.identity<StrategyAnalysisParameterActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisParameterActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisParameterActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['step_key', 'parameter_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, step_key: raw['step_key'], parameter_key: raw['parameter_key'] };
  },
  ['step_key', 'parameter_key'],
);

/**
 * Cast schema for mapping the StrategyAnalysisParameterActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisParameterActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { step_key: raw['step_key'], parameter_key: raw['parameter_key'] };
  },
  ['step_key', 'parameter_key'],
);
