import * as core from '../../core';

export interface PipedreamCatalogCategory {
  /** Pipedream identifier for this app category. */
  id: string;
  /** Display name used to identify the selected resource to a person. */
  name: string;
}

/**
 * Cast schema for the PipedreamCatalogCategory model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pipedreamCatalogCategory = core.cast.identity<PipedreamCatalogCategory>();

/**
 * Cast schema for mapping API responses to the PipedreamCatalogCategory application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pipedreamCatalogCategoryResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'name']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], name: raw['name'] };
  },
  ['id', 'name'],
);

/**
 * Cast schema for mapping the PipedreamCatalogCategory application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pipedreamCatalogCategoryRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], name: raw['name'] };
  },
  ['id', 'name'],
);
