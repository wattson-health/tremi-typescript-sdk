import * as core from '../../core';
import {
  StrategyConnectionProviderEnum,
  strategyConnectionProviderEnum,
} from './StrategyConnectionProviderEnum';

/**
 * An active provider authorization required to discover a recipe.
 */
export interface RecipeConnectionRequirement {
  /** Provider accounts that can be authorized for Strategy execution. */
  provider: StrategyConnectionProviderEnum;
  /** Identifier of the provider app or integration associated with the connection. */
  external_app_key?: string;
}

/**
 * Cast schema for the RecipeConnectionRequirement model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeConnectionRequirement = core.cast.identity<RecipeConnectionRequirement>();

/**
 * Cast schema for mapping API responses to the RecipeConnectionRequirement application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeConnectionRequirementResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['provider', 'external_app_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, provider: raw['provider'], external_app_key: raw['external_app_key'] };
  },
  ['provider'],
);

/**
 * Cast schema for mapping the RecipeConnectionRequirement application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeConnectionRequirementRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { provider: raw['provider'], external_app_key: raw['external_app_key'] };
  },
  ['provider'],
);
