import * as core from '../../core';
import {
  RankedAutomation,
  rankedAutomation,
  rankedAutomationRequest,
  rankedAutomationResponse,
} from './RankedAutomation';

/**
 * Stable catalog order and an optional strong page-specific recommendation.
 */
export interface RecommendResult {
  /** Eligible automations in recommendation order. */
  ranked: RankedAutomation[];
  /** Top automation when the active page supports a strong match. Null otherwise. */
  recommended_id: string | null;
}

/**
 * Cast schema for the RecommendResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recommendResult = core.cast.identity<RecommendResult>();

/**
 * Cast schema for mapping API responses to the RecommendResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recommendResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['ranked', 'recommended_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      ranked: Array.isArray(raw['ranked'])
        ? (raw['ranked'] as any[]).map((v: any) =>
            v == null ? v : rankedAutomationResponse.parse(v),
          )
        : (raw['ranked'] as any),
      recommended_id: raw['recommended_id'],
    };
  },
  ['ranked', 'recommended_id'],
);

/**
 * Cast schema for mapping the RecommendResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recommendResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ranked: Array.isArray(raw['ranked'])
        ? (raw['ranked'] as any[]).map((v: any) =>
            v == null ? v : rankedAutomationRequest.parse(v),
          )
        : (raw['ranked'] as any),
      recommended_id: raw['recommended_id'],
    };
  },
  ['ranked', 'recommended_id'],
);
