import * as core from '../../core';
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
import { FieldHint, fieldHint, fieldHintRequest, fieldHintResponse } from './FieldHint';
import {
  OfferedMatchSource,
  offeredMatchSource,
  offeredMatchSourceRequest,
  offeredMatchSourceResponse,
} from './OfferedMatchSource';

/**
 * Facts and confirmed descriptors approved for source matching.
 */
export interface MatchInteractions {
  /** Caller-supplied facts in meaningful order, distinct from verified workspace resources. */
  facts?: BusinessFact[];
  /** Prior questions and answers in conversational order. */
  clarifications?: Clarification[];
  /** Opt-in confirmed key and label pairs. Omit to withhold learned hints. */
  hints?: FieldHint[];
  /** Exact authorized offer without private values. Empty excludes every source. */
  source_descriptors?: OfferedMatchSource[];
}

/**
 * Cast schema for the MatchInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const matchInteractions = core.cast.identity<MatchInteractions>();

/**
 * Cast schema for mapping API responses to the MatchInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const matchInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'facts',
    'clarifications',
    'hints',
    'source_descriptors',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactResponse.parse(v)))
      : (raw['facts'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationResponse.parse(v),
        )
      : (raw['clarifications'] as any),
    hints: Array.isArray(raw['hints'])
      ? (raw['hints'] as any[]).map((v: any) => (v == null ? v : fieldHintResponse.parse(v)))
      : (raw['hints'] as any),
    source_descriptors: Array.isArray(raw['source_descriptors'])
      ? (raw['source_descriptors'] as any[]).map((v: any) =>
          v == null ? v : offeredMatchSourceResponse.parse(v),
        )
      : (raw['source_descriptors'] as any),
  };
}, []);

/**
 * Cast schema for mapping the MatchInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const matchInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactRequest.parse(v)))
      : (raw['facts'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationRequest.parse(v),
        )
      : (raw['clarifications'] as any),
    hints: Array.isArray(raw['hints'])
      ? (raw['hints'] as any[]).map((v: any) => (v == null ? v : fieldHintRequest.parse(v)))
      : (raw['hints'] as any),
    source_descriptors: Array.isArray(raw['source_descriptors'])
      ? (raw['source_descriptors'] as any[]).map((v: any) =>
          v == null ? v : offeredMatchSourceRequest.parse(v),
        )
      : (raw['source_descriptors'] as any),
  };
}, []);
