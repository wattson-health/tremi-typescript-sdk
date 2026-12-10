import * as core from '../../core';

/**
 * Legacy-compatible ticket defaults stored on a Strategy connection.
 */
export interface AutotaskFallbackFieldMap {
  /** Numeric Autotask company ID used when the conversation cannot be matched to a company. */
  company_id: number;
  /** Autotask company name associated with the fallback company. */
  company_name: string;
  /** Autotask contact ID to use when matching fails, or null if no fallback contact applies. */
  contact_id: number | null;
  /** Numeric Autotask queue ID for routing a ticket when another queue is unavailable. */
  queue_id: number;
  /** Default title used when a title cannot be derived from the conversation. */
  ticket_title: string;
  /** Numeric default Autotask priority ID for an unmatched company. */
  ticket_priority: number;
  /** Numeric fallback Autotask priority ID for a matched company. */
  ticket_priority_company_matched: number;
  /** Numeric Autotask issue-type picklist ID to use as the fallback. */
  ticket_issue_type_id: number;
  /** Numeric Autotask sub-issue picklist ID compatible with the fallback issue type. */
  ticket_sub_issue_type_id: number;
  /** Numeric Autotask picklist ID for the fallback ticket type. */
  ticket_type: number;
  /** Numeric Autotask picklist ID for the fallback ticket category. */
  ticket_category: number;
  /** Numeric Autotask ticket source picklist ID used by the fallback. */
  source: number;
  /** Numeric Autotask ticket status picklist ID used by the fallback. */
  status: number;
  /** Numeric Autotask billing code ID to apply when another code is unavailable. */
  billing_code_id: number;
}

/**
 * Cast schema for the AutotaskFallbackFieldMap model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const autotaskFallbackFieldMap = core.cast.identity<AutotaskFallbackFieldMap>();

/**
 * Cast schema for mapping API responses to the AutotaskFallbackFieldMap application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const autotaskFallbackFieldMapResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'company_id',
      'company_name',
      'contact_id',
      'queue_id',
      'ticket_title',
      'ticket_priority',
      'ticket_priority_company_matched',
      'ticket_issue_type_id',
      'ticket_sub_issue_type_id',
      'ticket_type',
      'ticket_category',
      'source',
      'status',
      'billing_code_id',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      company_id: raw['company_id'],
      company_name: raw['company_name'],
      contact_id: raw['contact_id'],
      queue_id: raw['queue_id'],
      ticket_title: raw['ticket_title'],
      ticket_priority: raw['ticket_priority'],
      ticket_priority_company_matched: raw['ticket_priority_company_matched'],
      ticket_issue_type_id: raw['ticket_issue_type_id'],
      ticket_sub_issue_type_id: raw['ticket_sub_issue_type_id'],
      ticket_type: raw['ticket_type'],
      ticket_category: raw['ticket_category'],
      source: raw['source'],
      status: raw['status'],
      billing_code_id: raw['billing_code_id'],
    };
  },
  [
    'company_id',
    'company_name',
    'contact_id',
    'queue_id',
    'ticket_title',
    'ticket_priority',
    'ticket_priority_company_matched',
    'ticket_issue_type_id',
    'ticket_sub_issue_type_id',
    'ticket_type',
    'ticket_category',
    'source',
    'status',
    'billing_code_id',
  ],
);

/**
 * Cast schema for mapping the AutotaskFallbackFieldMap application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const autotaskFallbackFieldMapRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      company_id: raw['company_id'],
      company_name: raw['company_name'],
      contact_id: raw['contact_id'],
      queue_id: raw['queue_id'],
      ticket_title: raw['ticket_title'],
      ticket_priority: raw['ticket_priority'],
      ticket_priority_company_matched: raw['ticket_priority_company_matched'],
      ticket_issue_type_id: raw['ticket_issue_type_id'],
      ticket_sub_issue_type_id: raw['ticket_sub_issue_type_id'],
      ticket_type: raw['ticket_type'],
      ticket_category: raw['ticket_category'],
      source: raw['source'],
      status: raw['status'],
      billing_code_id: raw['billing_code_id'],
    };
  },
  [
    'company_id',
    'company_name',
    'contact_id',
    'queue_id',
    'ticket_title',
    'ticket_priority',
    'ticket_priority_company_matched',
    'ticket_issue_type_id',
    'ticket_sub_issue_type_id',
    'ticket_type',
    'ticket_category',
    'source',
    'status',
    'billing_code_id',
  ],
);
