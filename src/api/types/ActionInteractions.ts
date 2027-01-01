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

/**
 * Exact action selection and ordered clarifications.
 */
export interface ActionInteractions {
  /** Existing completion action to refine. Omit to propose a new action. */
  action_key?: string;
  /** Prior questions and answers in conversational order. */
  clarifications?: Clarification[];
  /** Caller-supplied facts in meaningful order, distinct from verified workspace resources. */
  facts?: BusinessFact[];
}

/**
 * Cast schema for the ActionInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionInteractions = core.cast.identity<ActionInteractions>();

/**
 * Cast schema for mapping API responses to the ActionInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['action_key', 'clarifications', 'facts']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    action_key: raw['action_key'],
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
 * Cast schema for mapping the ActionInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    action_key: raw['action_key'],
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
