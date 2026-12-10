import * as core from '../../core';

/**
 * Identify an already prepared recipe when saving a local edited workflow.
 */
export interface RecipeSource {
  /** UUID of the recipe used to prepare or create this automation. */
  recipe_id: string;
  /** Version number of the selected configuration, component, or recipe. */
  version: number;
}

/**
 * Cast schema for the RecipeSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeSource = core.cast.identity<RecipeSource>();

/**
 * Cast schema for mapping API responses to the RecipeSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['recipe_id', 'version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, recipe_id: raw['recipe_id'], version: raw['version'] };
  },
  ['recipe_id', 'version'],
);

/**
 * Cast schema for mapping the RecipeSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { recipe_id: raw['recipe_id'], version: raw['version'] };
  },
  ['recipe_id', 'version'],
);
