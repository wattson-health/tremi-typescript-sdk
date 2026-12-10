import * as core from '../../core';

/**
 * Set a typed value (including JSON/null), or restore the original.
 */
export interface StrategyAnalysisChange {
  /** ID of the captured, computed, or merged field to change. */
  parameter_id: string;
  /** Value supplied for this field, interpreted according to its declared type. */
  value?: unknown | null;
  /** Whether to remove a correction and restore the original captured value. */
  restore_original?: boolean;
}

/**
 * Cast schema for the StrategyAnalysisChange model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisChange = core.cast.identity<StrategyAnalysisChange>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisChange application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisChangeResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['parameter_id', 'value', 'restore_original']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      parameter_id: raw['parameter_id'],
      value: raw['value'],
      restore_original: raw['restore_original'],
    };
  },
  ['parameter_id'],
);

/**
 * Cast schema for mapping the StrategyAnalysisChange application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisChangeRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      parameter_id: raw['parameter_id'],
      value: raw['value'],
      restore_original: raw['restore_original'],
    };
  },
  ['parameter_id'],
);
