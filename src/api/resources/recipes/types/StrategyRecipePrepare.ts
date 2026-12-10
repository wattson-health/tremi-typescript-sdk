import * as core from '../../../../core';
import {
  RecipeSetupChoices,
  recipeSetupChoices,
  recipeSetupChoicesRequest,
  recipeSetupChoicesResponse,
} from '../../../types/RecipeSetupChoices';
import { StrategyRecipePrepare } from '../client/requests/StrategyRecipePrepare';

/**
 * Pin the selected publication and map its slots to local resources.
 */
export type { StrategyRecipePrepare };

/**
 * Cast schema for the StrategyRecipePrepare model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRecipePrepare = core.cast.identity<StrategyRecipePrepare>();

/**
 * Cast schema for mapping API responses to the StrategyRecipePrepare application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRecipePrepareResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['version', 'bindings', 'setup']);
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
    };
  },
  ['version'],
);

/**
 * Cast schema for mapping the StrategyRecipePrepare application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRecipePrepareRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      version: raw['version'],
      bindings: raw['bindings'],
      setup: raw['setup'] == null ? raw['setup'] : recipeSetupChoicesRequest.parse(raw['setup']),
    };
  },
  ['version'],
);
