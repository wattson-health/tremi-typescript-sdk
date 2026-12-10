import * as core from '../../core';
import {
  AutotaskFallbackFieldMap,
  autotaskFallbackFieldMap,
  autotaskFallbackFieldMapRequest,
  autotaskFallbackFieldMapResponse,
} from './AutotaskFallbackFieldMap';
import {
  AutotaskPriorityRule,
  autotaskPriorityRule,
  autotaskPriorityRuleRequest,
  autotaskPriorityRuleResponse,
} from './AutotaskPriorityRule';

/**
 * Connection-level defaults and optional organization-owned ticket rules.

Missing maps retain direct-value behavior. JSON object keys are parsed as
integer Autotask IDs; rule values never depend on a shared spreadsheet cache.
 */
export interface AutotaskCreateTicketConfig {
  /** Autotask ticket field names that need values. Include a matching default in fallback_field_map for each entry. */
  required_fields: string[];
  /** Legacy-compatible ticket defaults stored on a Strategy connection. */
  fallback_field_map: AutotaskFallbackFieldMap;
  /** Autotask workspace URL used for ticket links. */
  platform_url: string;
  /** Display name of the agent handling the conversation used in ticket content. */
  ai_agent_name: string;
  /** Optional map from numeric Autotask priority IDs to eligibility and deadline rules. */
  priority_map?: Record<string, AutotaskPriorityRule> | null;
  /** Optional map from numeric Autotask issue-type IDs to lists of permitted sub-issue IDs. Include the fallback pair when both fields are required. */
  issue_subissue_map?: Record<string, number[]> | null;
}

/**
 * Cast schema for the AutotaskCreateTicketConfig model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const autotaskCreateTicketConfig = core.cast.identity<AutotaskCreateTicketConfig>();

/**
 * Cast schema for mapping API responses to the AutotaskCreateTicketConfig application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const autotaskCreateTicketConfigResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'required_fields',
      'fallback_field_map',
      'platform_url',
      'ai_agent_name',
      'priority_map',
      'issue_subissue_map',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      required_fields: raw['required_fields'],
      fallback_field_map:
        raw['fallback_field_map'] == null
          ? raw['fallback_field_map']
          : autotaskFallbackFieldMapResponse.parse(raw['fallback_field_map']),
      platform_url: raw['platform_url'],
      ai_agent_name: raw['ai_agent_name'],
      priority_map:
        raw['priority_map'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['priority_map'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : autotaskPriorityRuleResponse.parse(v),
                ],
              ),
            )
          : (raw['priority_map'] as any),
      issue_subissue_map: raw['issue_subissue_map'],
    };
  },
  ['required_fields', 'fallback_field_map', 'platform_url', 'ai_agent_name'],
);

/**
 * Cast schema for mapping the AutotaskCreateTicketConfig application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const autotaskCreateTicketConfigRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      required_fields: raw['required_fields'],
      fallback_field_map:
        raw['fallback_field_map'] == null
          ? raw['fallback_field_map']
          : autotaskFallbackFieldMapRequest.parse(raw['fallback_field_map']),
      platform_url: raw['platform_url'],
      ai_agent_name: raw['ai_agent_name'],
      priority_map:
        raw['priority_map'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['priority_map'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : autotaskPriorityRuleRequest.parse(v),
                ],
              ),
            )
          : (raw['priority_map'] as any),
      issue_subissue_map: raw['issue_subissue_map'],
    };
  },
  ['required_fields', 'fallback_field_map', 'platform_url', 'ai_agent_name'],
);
