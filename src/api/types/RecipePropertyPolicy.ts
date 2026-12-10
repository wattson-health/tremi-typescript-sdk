import * as core from '../../core';
import { ModeFa9Enum, modeFa9Enum } from './ModeFa9Enum';

/**
 * A reviewed portable default or a value supplied by the organization.

Ask fields cannot hold example values, keeping reference-account selections
out of published templates and repository exports.
 */
export interface RecipePropertyPolicy {
  mode?: ModeFa9Enum;
  /** Human-readable name shown beside this resource or choice. */
  label?: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Type expected when evaluating or storing this value. */
  value_type?: string;
  /** Whether the user must supply this input or property to finish setup or execution. */
  required?: boolean;
  /** Whether the available options depend on the selected connection. */
  account_specific?: boolean;
  value?: unknown;
}

/**
 * Cast schema for the RecipePropertyPolicy model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipePropertyPolicy = core.cast.identity<RecipePropertyPolicy>();

/**
 * Cast schema for mapping API responses to the RecipePropertyPolicy application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipePropertyPolicyResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'mode',
    'label',
    'description',
    'value_type',
    'required',
    'account_specific',
    'value',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    mode: raw['mode'],
    label: raw['label'],
    description: raw['description'],
    value_type: raw['value_type'],
    required: raw['required'],
    account_specific: raw['account_specific'],
    value: raw['value'],
  };
}, []);

/**
 * Cast schema for mapping the RecipePropertyPolicy application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipePropertyPolicyRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    mode: raw['mode'],
    label: raw['label'],
    description: raw['description'],
    value_type: raw['value_type'],
    required: raw['required'],
    account_specific: raw['account_specific'],
    value: raw['value'],
  };
}, []);
