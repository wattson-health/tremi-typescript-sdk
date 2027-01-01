import * as core from '../../core';
import {
  Clarification,
  clarification,
  clarificationRequest,
  clarificationResponse,
} from './Clarification';
import {
  BusinessFact,
  businessFact,
  businessFactRequest,
  businessFactResponse,
} from './BusinessFact';
import {
  FieldDefinition,
  fieldDefinition,
  fieldDefinitionRequest,
  fieldDefinitionResponse,
} from './FieldDefinition';

/**
 * Retain prior decisions about finding definitions.
 */
export interface FindingsInteractions {
  /** Existing step in the working draft. Omit for a new communication. */
  step_key?: string;
  /** Prior questions and answers in conversational order. */
  clarifications?: Clarification[];
  /** Caller-supplied facts in meaningful order, distinct from verified workspace resources. */
  facts?: BusinessFact[];
  /** Already reviewed findings, which must remain intact. */
  existing?: FieldDefinition[];
  /** Finding keys or labels the user declined. */
  excluded_findings?: string[];
}

/**
 * Cast schema for the FindingsInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const findingsInteractions = core.cast.identity<FindingsInteractions>();

/**
 * Cast schema for mapping API responses to the FindingsInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const findingsInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'step_key',
    'clarifications',
    'facts',
    'existing',
    'excluded_findings',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    step_key: raw['step_key'],
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationResponse.parse(v),
        )
      : (raw['clarifications'] as any),
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactResponse.parse(v)))
      : (raw['facts'] as any),
    existing: Array.isArray(raw['existing'])
      ? (raw['existing'] as any[]).map((v: any) =>
          v == null ? v : fieldDefinitionResponse.parse(v),
        )
      : (raw['existing'] as any),
    excluded_findings: raw['excluded_findings'],
  };
}, []);

/**
 * Cast schema for mapping the FindingsInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const findingsInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    step_key: raw['step_key'],
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationRequest.parse(v),
        )
      : (raw['clarifications'] as any),
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactRequest.parse(v)))
      : (raw['facts'] as any),
    existing: Array.isArray(raw['existing'])
      ? (raw['existing'] as any[]).map((v: any) =>
          v == null ? v : fieldDefinitionRequest.parse(v),
        )
      : (raw['existing'] as any),
    excluded_findings: raw['excluded_findings'],
  };
}, []);
