import * as core from '../../core';

/**
 * A non-secret organization-owned resource choice.
 */
export interface RecipeSlotOption {
  /** Value supplied for this field, interpreted according to its declared type. */
  value: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
}

/**
 * Cast schema for the RecipeSlotOption model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeSlotOption = core.cast.identity<RecipeSlotOption>();

/**
 * Cast schema for mapping API responses to the RecipeSlotOption application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeSlotOptionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['value', 'label']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, value: raw['value'], label: raw['label'] };
  },
  ['value', 'label'],
);

/**
 * Cast schema for mapping the RecipeSlotOption application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeSlotOptionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { value: raw['value'], label: raw['label'] };
  },
  ['value', 'label'],
);
