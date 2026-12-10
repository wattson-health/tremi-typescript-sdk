import * as core from '../../core';
import {
  StrategyRecipeSchema,
  strategyRecipeSchema,
  strategyRecipeSchemaRequest,
  strategyRecipeSchemaResponse,
} from './StrategyRecipeSchema';

/**
 * One published recipe with a portable identity and template document.
 */
export interface StrategyRecipe {
  /** UUID of the recipe used to prepare or create this automation. */
  recipe_id?: string;
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key?: string;
  /** Version number of the selected configuration, component, or recipe. */
  version?: number;
  /** Display name used to identify the selected resource to a person. */
  name?: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Provider catalog category used to classify or filter apps. */
  category?: string;
  /** A portable document; local audience IDs and publication state are excluded. */
  document: StrategyRecipeSchema;
}

/**
 * Cast schema for the StrategyRecipe model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRecipe = core.cast.identity<StrategyRecipe>();

/**
 * Cast schema for mapping API responses to the StrategyRecipe application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRecipeResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'recipe_id',
      'key',
      'version',
      'name',
      'description',
      'category',
      'document',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      recipe_id: raw['recipe_id'],
      key: raw['key'],
      version: raw['version'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      document:
        raw['document'] == null
          ? raw['document']
          : strategyRecipeSchemaResponse.parse(raw['document']),
    };
  },
  ['document'],
);

/**
 * Cast schema for mapping the StrategyRecipe application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRecipeRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      recipe_id: raw['recipe_id'],
      key: raw['key'],
      version: raw['version'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      document:
        raw['document'] == null
          ? raw['document']
          : strategyRecipeSchemaRequest.parse(raw['document']),
    };
  },
  ['document'],
);
