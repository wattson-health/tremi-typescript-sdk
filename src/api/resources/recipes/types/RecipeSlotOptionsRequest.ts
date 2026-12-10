import * as core from '../../../../core';
import { RecipeSlotOptionsRequest } from '../client/requests/RecipeSlotOptionsRequest';

/**
 * Read compatible choices after selecting any required connection slots.
 */
export type { RecipeSlotOptionsRequest };

/**
 * Cast schema for the RecipeSlotOptionsRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeSlotOptionsRequest = core.cast.identity<RecipeSlotOptionsRequest>();

/**
 * Cast schema for mapping API responses to the RecipeSlotOptionsRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeSlotOptionsRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['version', 'slot', 'bindings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, version: raw['version'], slot: raw['slot'], bindings: raw['bindings'] };
  },
  ['version', 'slot'],
);

/**
 * Cast schema for mapping the RecipeSlotOptionsRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeSlotOptionsRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { version: raw['version'], slot: raw['slot'], bindings: raw['bindings'] };
  },
  ['version', 'slot'],
);
