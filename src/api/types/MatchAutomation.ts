import * as core from '../../core';
import {
  FieldDefinition,
  fieldDefinition,
  fieldDefinitionRequest,
  fieldDefinitionResponse,
} from './FieldDefinition';

/**
 * One pinned published form or explicitly supplied unsaved fields.
 */
export interface MatchAutomation {
  /** Unsaved input definitions, in form order. Omit when using a saved automation. */
  fields?: FieldDefinition[];
  /** Resolve published run-form inputs from this automation instead of supplying fields. */
  automation_id?: string;
  /** Require this exact publication of automation_id. A changed publication returns stale_revision. */
  published_version?: number;
  /** Distinct published keys in match order. Supply with automation_id and published_version to choose the requested fields. */
  input_keys?: string[];
}

/**
 * Cast schema for the MatchAutomation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const matchAutomation = core.cast.identity<MatchAutomation>();

/**
 * Cast schema for mapping API responses to the MatchAutomation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const matchAutomationResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'fields',
    'automation_id',
    'published_version',
    'input_keys',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    fields: Array.isArray(raw['fields'])
      ? (raw['fields'] as any[]).map((v: any) => (v == null ? v : fieldDefinitionResponse.parse(v)))
      : (raw['fields'] as any),
    automation_id: raw['automation_id'],
    published_version: raw['published_version'],
    input_keys: raw['input_keys'],
  };
}, []);

/**
 * Cast schema for mapping the MatchAutomation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const matchAutomationRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    fields: Array.isArray(raw['fields'])
      ? (raw['fields'] as any[]).map((v: any) => (v == null ? v : fieldDefinitionRequest.parse(v)))
      : (raw['fields'] as any),
    automation_id: raw['automation_id'],
    published_version: raw['published_version'],
    input_keys: raw['input_keys'],
  };
}, []);
