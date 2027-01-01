import * as core from '../../core';
import {
  ObservedRelationship,
  observedRelationship,
  observedRelationshipRequest,
  observedRelationshipResponse,
} from './ObservedRelationship';
import {
  BusinessFact,
  businessFact,
  businessFactRequest,
  businessFactResponse,
} from './BusinessFact';
import {
  Clarification,
  clarification,
  clarificationRequest,
  clarificationResponse,
} from './Clarification';

/**
 * Authorized facts and optional session familiarity for discovery.
 */
export interface DiscoveryInteractions {
  /** Distinct IDs familiar from this session on the active page, in the allowed catalog. */
  familiar_automation_ids?: string[];
  /** Qualified live observations associated with known structural identities. Shared only with permission and never disclosed to the provider. */
  observed_relationships?: ObservedRelationship[];
  /** Use approved familiarity and saved relationships. Defaults to true. */
  reuse_familiarity?: boolean;
  /** Caller-supplied facts in meaningful order, distinct from verified workspace resources. */
  facts?: BusinessFact[];
  /** Prior questions and answers in conversational order. */
  clarifications?: Clarification[];
}

/**
 * Cast schema for the DiscoveryInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoveryInteractions = core.cast.identity<DiscoveryInteractions>();

/**
 * Cast schema for mapping API responses to the DiscoveryInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoveryInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'familiar_automation_ids',
    'observed_relationships',
    'reuse_familiarity',
    'facts',
    'clarifications',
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
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactResponse.parse(v)))
      : (raw['facts'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationResponse.parse(v),
        )
      : (raw['clarifications'] as any),
  };
}, []);

/**
 * Cast schema for mapping the DiscoveryInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoveryInteractionsRequest = core.cast.object((raw: any): any => {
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
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactRequest.parse(v)))
      : (raw['facts'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationRequest.parse(v),
        )
      : (raw['clarifications'] as any),
  };
}, []);
