import * as core from '../../core';
import {
  DraftSetupResource,
  draftSetupResource,
  draftSetupResourceRequest,
  draftSetupResourceResponse,
} from './DraftSetupResource';
import {
  RecipeInputField,
  recipeInputField,
  recipeInputFieldRequest,
  recipeInputFieldResponse,
} from './RecipeInputField';
import {
  ResolvedSetupReference,
  resolvedSetupReference,
  resolvedSetupReferenceRequest,
  resolvedSetupReferenceResponse,
} from './ResolvedSetupReference';

/**
 * Saved setup independent of a live recipe record.

input_accounts records which recipient account supplied each literal answer,
so changing accounts invalidates selections even after a partial save.
 */
export interface StrategyDraftSetupSchema {
  /** Declared resources required to complete setup or run the automation. */
  resources?: DraftSetupResource[];
  /** Definitions of editable input values available before saving the resource. */
  input_fields?: RecipeInputField[];
  /** Values to fill into the recipe's declared automation inputs. */
  input_values?: Record<string, unknown>;
  /** Provider account selections required by this component. */
  input_accounts?: Record<string, string>;
  /** Resource bindings already resolved against this organization's eligible setup choices. */
  resolved_references?: ResolvedSetupReference[];
}

/**
 * Cast schema for the StrategyDraftSetupSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyDraftSetupSchema = core.cast.identity<StrategyDraftSetupSchema>();

/**
 * Cast schema for mapping API responses to the StrategyDraftSetupSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyDraftSetupSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'resources',
    'input_fields',
    'input_values',
    'input_accounts',
    'resolved_references',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    resources: Array.isArray(raw['resources'])
      ? (raw['resources'] as any[]).map((v: any) =>
          v == null ? v : draftSetupResourceResponse.parse(v),
        )
      : (raw['resources'] as any),
    input_fields: Array.isArray(raw['input_fields'])
      ? (raw['input_fields'] as any[]).map((v: any) =>
          v == null ? v : recipeInputFieldResponse.parse(v),
        )
      : (raw['input_fields'] as any),
    input_values: raw['input_values'],
    input_accounts: raw['input_accounts'],
    resolved_references: Array.isArray(raw['resolved_references'])
      ? (raw['resolved_references'] as any[]).map((v: any) =>
          v == null ? v : resolvedSetupReferenceResponse.parse(v),
        )
      : (raw['resolved_references'] as any),
  };
}, []);

/**
 * Cast schema for mapping the StrategyDraftSetupSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyDraftSetupSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    resources: Array.isArray(raw['resources'])
      ? (raw['resources'] as any[]).map((v: any) =>
          v == null ? v : draftSetupResourceRequest.parse(v),
        )
      : (raw['resources'] as any),
    input_fields: Array.isArray(raw['input_fields'])
      ? (raw['input_fields'] as any[]).map((v: any) =>
          v == null ? v : recipeInputFieldRequest.parse(v),
        )
      : (raw['input_fields'] as any),
    input_values: raw['input_values'],
    input_accounts: raw['input_accounts'],
    resolved_references: Array.isArray(raw['resolved_references'])
      ? (raw['resolved_references'] as any[]).map((v: any) =>
          v == null ? v : resolvedSetupReferenceRequest.parse(v),
        )
      : (raw['resolved_references'] as any),
  };
}, []);
