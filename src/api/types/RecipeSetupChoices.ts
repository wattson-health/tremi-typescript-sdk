import * as core from '../../core';
import {
  RecipeSetupChoicesResourcesValue,
  recipeSetupChoicesResourcesValue,
  recipeSetupChoicesResourcesValueRequest,
  recipeSetupChoicesResourcesValueResponse,
} from './RecipeSetupChoicesResourcesValue';

/**
 * Optional setup answers accepted by recipe preparation and explicit copy.
 */
export interface RecipeSetupChoices {
  /** Declared resources required to complete setup or run the automation. */
  resources?: Record<string, RecipeSetupChoicesResourcesValue>;
  /** Values to fill into the recipe's declared automation inputs. */
  input_values?: Record<string, unknown>;
}

/**
 * Cast schema for the RecipeSetupChoices model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeSetupChoices = core.cast.identity<RecipeSetupChoices>();

/**
 * Cast schema for mapping API responses to the RecipeSetupChoices application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeSetupChoicesResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['resources', 'input_values']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, resources: raw['resources'], input_values: raw['input_values'] };
}, []);

/**
 * Cast schema for mapping the RecipeSetupChoices application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeSetupChoicesRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { resources: raw['resources'], input_values: raw['input_values'] };
}, []);
