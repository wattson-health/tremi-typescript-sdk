import * as core from '../../core';
import { Citation, citation, citationRequest, citationResponse } from './Citation';

/**
 * A supported answer and the selected evidence used.
 */
export interface AnalysisOperationResult {
  /** Answer based on evidence actually inspected. */
  answer: string;
  /** Nonempty ordered citations for the answer. */
  citations: Citation[];
}

/**
 * Cast schema for the AnalysisOperationResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analysisOperationResult = core.cast.identity<AnalysisOperationResult>();

/**
 * Cast schema for mapping API responses to the AnalysisOperationResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analysisOperationResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['answer', 'citations']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      answer: raw['answer'],
      citations: Array.isArray(raw['citations'])
        ? (raw['citations'] as any[]).map((v: any) => (v == null ? v : citationResponse.parse(v)))
        : (raw['citations'] as any),
    };
  },
  ['answer', 'citations'],
);

/**
 * Cast schema for mapping the AnalysisOperationResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analysisOperationResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      answer: raw['answer'],
      citations: Array.isArray(raw['citations'])
        ? (raw['citations'] as any[]).map((v: any) => (v == null ? v : citationRequest.parse(v)))
        : (raw['citations'] as any),
    };
  },
  ['answer', 'citations'],
);
