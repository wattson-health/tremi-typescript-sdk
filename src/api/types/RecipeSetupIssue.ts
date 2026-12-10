import * as core from '../../core';

/**
 * An actionable, credential-free setup reminder.
 */
export interface RecipeSetupIssue {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  /** Explanation or message text associated with the enclosing rule, result or transport. */
  message: string;
}

/**
 * Cast schema for the RecipeSetupIssue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeSetupIssue = core.cast.identity<RecipeSetupIssue>();

/**
 * Cast schema for mapping API responses to the RecipeSetupIssue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeSetupIssueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'label', 'message']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], label: raw['label'], message: raw['message'] };
  },
  ['key', 'label', 'message'],
);

/**
 * Cast schema for mapping the RecipeSetupIssue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeSetupIssueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], label: raw['label'], message: raw['message'] };
  },
  ['key', 'label', 'message'],
);
