import * as core from '../../core';
import { AnalysisValueSourceType, analysisValueSourceType } from './AnalysisValueSourceType';

/**
 * Use one finding belonging to an exact conversation step.
 */
export interface AnalysisValueSource {
  /** Read a finding from a conversation. */
  type: 'analysis_parameter';
  /** Native conversation step key. */
  step_key: string;
  /** Finding key within that step. */
  parameter_key: string;
}

export namespace AnalysisValueSource {
  export type Type = AnalysisValueSourceType;
  export const Type = AnalysisValueSourceType;
}

/**
 * Cast schema for the AnalysisValueSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analysisValueSource = core.cast.identity<AnalysisValueSource>();

/**
 * Cast schema for mapping API responses to the AnalysisValueSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analysisValueSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'step_key', 'parameter_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      step_key: raw['step_key'],
      parameter_key: raw['parameter_key'],
    };
  },
  ['type', 'step_key', 'parameter_key'],
);

/**
 * Cast schema for mapping the AnalysisValueSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analysisValueSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], step_key: raw['step_key'], parameter_key: raw['parameter_key'] };
  },
  ['type', 'step_key', 'parameter_key'],
);
