import * as core from '../../core';
import {
  Recommendation,
  recommendation,
  recommendationRequest,
  recommendationResponse,
} from './Recommendation';
import { Idea, idea, ideaRequest, ideaResponse } from './Idea';

/**
 * Ranked suggestions and distinct new ideas.
 */
export interface DiscoveryResult {
  /** Up to three workspace automations in relevance order. */
  existing: Recommendation[];
  /** Up to two distinct new workflow ideas, most useful first. */
  ideas: Idea[];
}

/**
 * Cast schema for the DiscoveryResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoveryResult = core.cast.identity<DiscoveryResult>();

/**
 * Cast schema for mapping API responses to the DiscoveryResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoveryResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['existing', 'ideas']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      existing: Array.isArray(raw['existing'])
        ? (raw['existing'] as any[]).map((v: any) =>
            v == null ? v : recommendationResponse.parse(v),
          )
        : (raw['existing'] as any),
      ideas: Array.isArray(raw['ideas'])
        ? (raw['ideas'] as any[]).map((v: any) => (v == null ? v : ideaResponse.parse(v)))
        : (raw['ideas'] as any),
    };
  },
  ['existing', 'ideas'],
);

/**
 * Cast schema for mapping the DiscoveryResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoveryResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      existing: Array.isArray(raw['existing'])
        ? (raw['existing'] as any[]).map((v: any) =>
            v == null ? v : recommendationRequest.parse(v),
          )
        : (raw['existing'] as any),
      ideas: Array.isArray(raw['ideas'])
        ? (raw['ideas'] as any[]).map((v: any) => (v == null ? v : ideaRequest.parse(v)))
        : (raw['ideas'] as any),
    };
  },
  ['existing', 'ideas'],
);
