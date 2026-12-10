import * as core from '../../core';

/**
 * Describe a priority's eligibility and elapsed-hour ticket deadline.

``company_matched`` permits this priority for a recognized company. Unmatched
companies always use the connection's fallback priority instead.
 */
export interface AutotaskPriorityRule {
  /** Whether this priority can be selected for a recognized company. An unmatched company uses the configured fallback priority. */
  company_matched: boolean;
  /** Nonnegative hours to add when computing the ticket deadline for this priority. */
  due_date_delta: number;
}

/**
 * Cast schema for the AutotaskPriorityRule model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const autotaskPriorityRule = core.cast.identity<AutotaskPriorityRule>();

/**
 * Cast schema for mapping API responses to the AutotaskPriorityRule application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const autotaskPriorityRuleResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['company_matched', 'due_date_delta']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      company_matched: raw['company_matched'],
      due_date_delta: raw['due_date_delta'],
    };
  },
  ['company_matched', 'due_date_delta'],
);

/**
 * Cast schema for mapping the AutotaskPriorityRule application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const autotaskPriorityRuleRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { company_matched: raw['company_matched'], due_date_delta: raw['due_date_delta'] };
  },
  ['company_matched', 'due_date_delta'],
);
