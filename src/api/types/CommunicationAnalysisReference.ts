import * as core from '../../core';

/**
 * Locate the immutable identity of the attempt's analysis within a run.
 */
export interface CommunicationAnalysisReference {
  /** Owning run whose analysis endpoint exposes this result. */
  run_id: string;
  /** Result to select within that run's analysis. */
  result_id: string;
  /** Stable pursuit step or incoming entry that produced the result. */
  step_key: string;
}

/**
 * Cast schema for the CommunicationAnalysisReference model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationAnalysisReference = core.cast.identity<CommunicationAnalysisReference>();

/**
 * Cast schema for mapping API responses to the CommunicationAnalysisReference application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationAnalysisReferenceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['run_id', 'result_id', 'step_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      run_id: raw['run_id'],
      result_id: raw['result_id'],
      step_key: raw['step_key'],
    };
  },
  ['run_id', 'result_id', 'step_key'],
);

/**
 * Cast schema for mapping the CommunicationAnalysisReference application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationAnalysisReferenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { run_id: raw['run_id'], result_id: raw['result_id'], step_key: raw['step_key'] };
  },
  ['run_id', 'result_id', 'step_key'],
);
