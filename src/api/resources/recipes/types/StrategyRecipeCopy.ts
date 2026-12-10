import * as core from '../../../../core';
import {
  RecipeSetupChoices,
  recipeSetupChoices,
  recipeSetupChoicesRequest,
  recipeSetupChoicesResponse,
} from '../../../types/RecipeSetupChoices';
import { StrategyRecipeCopy } from '../client/requests/StrategyRecipeCopy';

/**
 * Explicitly persist an independent draft from a prepared recipe.
 */
export type { StrategyRecipeCopy };

/**
 * Cast schema for the StrategyRecipeCopy model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRecipeCopy = core.cast.identity<StrategyRecipeCopy>();

/**
 * Cast schema for mapping API responses to the StrategyRecipeCopy application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRecipeCopyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'version',
      'bindings',
      'setup',
      'creation_key',
      'name',
      'description',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      version: raw['version'],
      bindings: raw['bindings'],
      setup: raw['setup'] == null ? raw['setup'] : recipeSetupChoicesResponse.parse(raw['setup']),
      creation_key: raw['creation_key'],
      name: raw['name'],
      description: raw['description'],
    };
  },
  ['version'],
);

/**
 * Cast schema for mapping the StrategyRecipeCopy application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRecipeCopyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      version: raw['version'],
      bindings: raw['bindings'],
      setup: raw['setup'] == null ? raw['setup'] : recipeSetupChoicesRequest.parse(raw['setup']),
      creation_key: raw['creation_key'],
      name: raw['name'],
      description: raw['description'],
    };
  },
  ['version'],
);
