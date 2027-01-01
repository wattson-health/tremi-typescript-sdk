import * as core from '../../core';
import {
  FindingDescriptor,
  findingDescriptor,
  findingDescriptorRequest,
  findingDescriptorResponse,
} from './FindingDescriptor';
import { FieldHint, fieldHint, fieldHintRequest, fieldHintResponse } from './FieldHint';
import {
  ObservedRelationship,
  observedRelationship,
  observedRelationshipRequest,
  observedRelationshipResponse,
} from './ObservedRelationship';

/**
 * Selected scalar descriptors and explicitly shared hints.
 */
export interface MappingInteractions {
  /** Approved scalar descriptors in order. Never include the result values. */
  findings: FindingDescriptor[];
  /** Up to eight explicitly shared key and label pairs with distinct keys. Omit to withhold learned hints. */
  hints?: FieldHint[];
  /** Qualified live observations associated with known structural identities. Shared only with permission and never disclosed to the provider. */
  observed_relationships?: ObservedRelationship[];
}

/**
 * Cast schema for the MappingInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const mappingInteractions = core.cast.identity<MappingInteractions>();

/**
 * Cast schema for mapping API responses to the MappingInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const mappingInteractionsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['findings', 'hints', 'observed_relationships']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      findings: Array.isArray(raw['findings'])
        ? (raw['findings'] as any[]).map((v: any) =>
            v == null ? v : findingDescriptorResponse.parse(v),
          )
        : (raw['findings'] as any),
      hints: Array.isArray(raw['hints'])
        ? (raw['hints'] as any[]).map((v: any) => (v == null ? v : fieldHintResponse.parse(v)))
        : (raw['hints'] as any),
      observed_relationships: Array.isArray(raw['observed_relationships'])
        ? (raw['observed_relationships'] as any[]).map((v: any) =>
            v == null ? v : observedRelationshipResponse.parse(v),
          )
        : (raw['observed_relationships'] as any),
    };
  },
  ['findings'],
);

/**
 * Cast schema for mapping the MappingInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const mappingInteractionsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      findings: Array.isArray(raw['findings'])
        ? (raw['findings'] as any[]).map((v: any) =>
            v == null ? v : findingDescriptorRequest.parse(v),
          )
        : (raw['findings'] as any),
      hints: Array.isArray(raw['hints'])
        ? (raw['hints'] as any[]).map((v: any) => (v == null ? v : fieldHintRequest.parse(v)))
        : (raw['hints'] as any),
      observed_relationships: Array.isArray(raw['observed_relationships'])
        ? (raw['observed_relationships'] as any[]).map((v: any) =>
            v == null ? v : observedRelationshipRequest.parse(v),
          )
        : (raw['observed_relationships'] as any),
    };
  },
  ['findings'],
);
