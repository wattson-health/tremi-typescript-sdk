import * as core from '../../core';
import {
  AttemptRestriction,
  attemptRestriction,
  attemptRestrictionRequest,
  attemptRestrictionResponse,
} from './AttemptRestriction';
import {
  Clarification,
  clarification,
  clarificationRequest,
  clarificationResponse,
} from './Clarification';

/**
 * Limit selected evidence before any reading or provider dispatch.
 */
export interface AnalysisInteractions {
  /** Distinct authorized runs. Empty explicitly selects no evidence. */
  run_ids?: string[];
  /** Attempt-only restrictions. Unsupported attempt-only retrieval is rejected without reading broader evidence. */
  attempts?: AttemptRestriction[];
  /** Prior questions and answers in conversational order. */
  clarifications?: Clarification[];
}

/**
 * Cast schema for the AnalysisInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analysisInteractions = core.cast.identity<AnalysisInteractions>();

/**
 * Cast schema for mapping API responses to the AnalysisInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analysisInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['run_ids', 'attempts', 'clarifications']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    run_ids: raw['run_ids'],
    attempts: Array.isArray(raw['attempts'])
      ? (raw['attempts'] as any[]).map((v: any) =>
          v == null ? v : attemptRestrictionResponse.parse(v),
        )
      : (raw['attempts'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationResponse.parse(v),
        )
      : (raw['clarifications'] as any),
  };
}, []);

/**
 * Cast schema for mapping the AnalysisInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analysisInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    run_ids: raw['run_ids'],
    attempts: Array.isArray(raw['attempts'])
      ? (raw['attempts'] as any[]).map((v: any) =>
          v == null ? v : attemptRestrictionRequest.parse(v),
        )
      : (raw['attempts'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationRequest.parse(v),
        )
      : (raw['clarifications'] as any),
  };
}, []);
