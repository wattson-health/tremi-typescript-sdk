import * as core from '../../core';

/**
 * A prior question and the answer the user supplied.
 */
export interface Clarification {
  /** Question returned by the previous operation. */
  question: string;
  /** User's answer to this question. */
  answer: string;
}

/**
 * Cast schema for the Clarification model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const clarification = core.cast.identity<Clarification>();

/**
 * Cast schema for mapping API responses to the Clarification application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const clarificationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['question', 'answer']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, question: raw['question'], answer: raw['answer'] };
  },
  ['question', 'answer'],
);

/**
 * Cast schema for mapping the Clarification application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const clarificationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { question: raw['question'], answer: raw['answer'] };
  },
  ['question', 'answer'],
);
