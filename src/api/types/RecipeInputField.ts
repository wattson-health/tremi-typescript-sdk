import * as core from '../../core';
import { ModeFa9Enum, modeFa9Enum } from './ModeFa9Enum';

/**
 * A portable policy for one literal within a stable completion-action step.
 */
export interface RecipeInputField {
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
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Key of an action in the automation's configuration. */
  action_key: string;
  /** Stable resource slot key used in draft references and setup bindings. */
  resource_key?: string;
  /** Path to the affected configuration field or value inside the relevant document. */
  path: string[];
}

/**
 * Cast schema for the RecipeInputField model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeInputField = core.cast.identity<RecipeInputField>();

/**
 * Cast schema for mapping API responses to the RecipeInputField application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeInputFieldResponse = core.cast.object(
  (raw: any): any => {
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
      'key',
      'action_key',
      'resource_key',
      'path',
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
      key: raw['key'],
      action_key: raw['action_key'],
      resource_key: raw['resource_key'],
      path: raw['path'],
    };
  },
  ['key', 'action_key', 'path'],
);

/**
 * Cast schema for mapping the RecipeInputField application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeInputFieldRequest = core.cast.object(
  (raw: any): any => {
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
      key: raw['key'],
      action_key: raw['action_key'],
      resource_key: raw['resource_key'],
      path: raw['path'],
    };
  },
  ['key', 'action_key', 'path'],
);
