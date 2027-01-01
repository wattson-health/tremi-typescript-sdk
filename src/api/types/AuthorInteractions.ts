import * as core from '../../core';
import {
  SelectedField,
  selectedField,
  selectedFieldRequest,
  selectedFieldResponse,
} from './SelectedField';
import { FieldHint, fieldHint, fieldHintRequest, fieldHintResponse } from './FieldHint';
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

/**
 * Authorized selections and previous user decisions in review order.
 */
export interface AuthorInteractions {
  /** Ordered input sources and finding destinations across the supplied pages. At most twenty selections in total. */
  selected_fields?: SelectedField[];
  /** Confirmed field keys and labels only, when explicitly shared. */
  hints?: FieldHint[];
  /** Prior questions and answers in conversational order. */
  clarifications?: Clarification[];
  /** Caller-supplied facts in meaningful order, distinct from verified workspace resources. */
  facts?: BusinessFact[];
}

/**
 * Cast schema for the AuthorInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const authorInteractions = core.cast.identity<AuthorInteractions>();

/**
 * Cast schema for mapping API responses to the AuthorInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const authorInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['selected_fields', 'hints', 'clarifications', 'facts']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    selected_fields: Array.isArray(raw['selected_fields'])
      ? (raw['selected_fields'] as any[]).map((v: any) =>
          v == null ? v : selectedFieldResponse.parse(v),
        )
      : (raw['selected_fields'] as any),
    hints: Array.isArray(raw['hints'])
      ? (raw['hints'] as any[]).map((v: any) => (v == null ? v : fieldHintResponse.parse(v)))
      : (raw['hints'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationResponse.parse(v),
        )
      : (raw['clarifications'] as any),
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactResponse.parse(v)))
      : (raw['facts'] as any),
  };
}, []);

/**
 * Cast schema for mapping the AuthorInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const authorInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    selected_fields: Array.isArray(raw['selected_fields'])
      ? (raw['selected_fields'] as any[]).map((v: any) =>
          v == null ? v : selectedFieldRequest.parse(v),
        )
      : (raw['selected_fields'] as any),
    hints: Array.isArray(raw['hints'])
      ? (raw['hints'] as any[]).map((v: any) => (v == null ? v : fieldHintRequest.parse(v)))
      : (raw['hints'] as any),
    clarifications: Array.isArray(raw['clarifications'])
      ? (raw['clarifications'] as any[]).map((v: any) =>
          v == null ? v : clarificationRequest.parse(v),
        )
      : (raw['clarifications'] as any),
    facts: Array.isArray(raw['facts'])
      ? (raw['facts'] as any[]).map((v: any) => (v == null ? v : businessFactRequest.parse(v)))
      : (raw['facts'] as any),
  };
}, []);
