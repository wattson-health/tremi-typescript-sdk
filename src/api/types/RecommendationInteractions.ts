import * as core from '../../core';
import {
  ObservedRelationship,
  observedRelationship,
  observedRelationshipRequest,
  observedRelationshipResponse,
} from './ObservedRelationship';

/**
 * Request-local user history approved for use in ranking.
 */
export interface RecommendationInteractions {
  /** Distinct IDs familiar from this session on the active page, in the allowed catalog. */
  familiar_automation_ids?: string[];
  /** Qualified live observations associated with known structural identities. Shared only with permission and never disclosed to the provider. */
  observed_relationships?: ObservedRelationship[];
  /** Use approved familiarity and saved relationships. Defaults to true. */
  reuse_familiarity?: boolean;
}

/**
 * Cast schema for the RecommendationInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recommendationInteractions = core.cast.identity<RecommendationInteractions>();

/**
 * Cast schema for mapping API responses to the RecommendationInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recommendationInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'familiar_automation_ids',
    'observed_relationships',
    'reuse_familiarity',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    familiar_automation_ids: raw['familiar_automation_ids'],
    observed_relationships: Array.isArray(raw['observed_relationships'])
      ? (raw['observed_relationships'] as any[]).map((v: any) =>
          v == null ? v : observedRelationshipResponse.parse(v),
        )
      : (raw['observed_relationships'] as any),
    reuse_familiarity: raw['reuse_familiarity'],
  };
}, []);

/**
 * Cast schema for mapping the RecommendationInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recommendationInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    familiar_automation_ids: raw['familiar_automation_ids'],
    observed_relationships: Array.isArray(raw['observed_relationships'])
      ? (raw['observed_relationships'] as any[]).map((v: any) =>
          v == null ? v : observedRelationshipRequest.parse(v),
        )
      : (raw['observed_relationships'] as any),
    reuse_familiarity: raw['reuse_familiarity'],
  };
}, []);
