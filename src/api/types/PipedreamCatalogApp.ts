import * as core from '../../core';
import { AuthTypeEnum, authTypeEnum } from './AuthTypeEnum';

export interface PipedreamCatalogApp {
  /** Pipedream app ID. Use its name_slug when the Connect request asks for an app key. */
  id?: string | null;
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Provider catalog identifier used to select or link to this app. */
  name_slug: string;
  /** URL of artwork displayed with the recipe, when supplied. */
  img_src: string;
  /** * `oauth` - oauth
   * `keys` - keys */
  auth_type: AuthTypeEnum;
  /** Catalog categories available for browsing provider apps. */
  categories?: string[];
  /** Relative ordering weight for recipes featured in the catalog. */
  featured_weight?: number;
}

/**
 * Cast schema for the PipedreamCatalogApp model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pipedreamCatalogApp = core.cast.identity<PipedreamCatalogApp>();

/**
 * Cast schema for mapping API responses to the PipedreamCatalogApp application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pipedreamCatalogAppResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'name_slug',
      'img_src',
      'auth_type',
      'categories',
      'featured_weight',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      name: raw['name'],
      name_slug: raw['name_slug'],
      img_src: raw['img_src'],
      auth_type: raw['auth_type'],
      categories: raw['categories'],
      featured_weight: raw['featured_weight'],
    };
  },
  ['name', 'name_slug', 'img_src', 'auth_type'],
);

/**
 * Cast schema for mapping the PipedreamCatalogApp application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pipedreamCatalogAppRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      name_slug: raw['name_slug'],
      img_src: raw['img_src'],
      auth_type: raw['auth_type'],
      categories: raw['categories'],
      featured_weight: raw['featured_weight'],
    };
  },
  ['name', 'name_slug', 'img_src', 'auth_type'],
);
