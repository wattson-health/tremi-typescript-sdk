import * as core from '../../core';
import {
  PipedreamCatalogApp,
  pipedreamCatalogApp,
  pipedreamCatalogAppRequest,
  pipedreamCatalogAppResponse,
} from './PipedreamCatalogApp';
import {
  PipedreamCatalogCategory,
  pipedreamCatalogCategory,
  pipedreamCatalogCategoryRequest,
  pipedreamCatalogCategoryResponse,
} from './PipedreamCatalogCategory';

export interface PipedreamAppCatalog {
  /** Available provider apps for this page or discovery result. */
  apps: PipedreamCatalogApp[];
  /** Catalog categories available for browsing provider apps. */
  categories: PipedreamCatalogCategory[];
  /** Time the displayed provider or configuration information was retrieved. */
  fetched_at: string;
}

/**
 * Cast schema for the PipedreamAppCatalog model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pipedreamAppCatalog = core.cast.identity<PipedreamAppCatalog>();

/**
 * Cast schema for mapping API responses to the PipedreamAppCatalog application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pipedreamAppCatalogResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['apps', 'categories', 'fetched_at']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      apps: Array.isArray(raw['apps'])
        ? (raw['apps'] as any[]).map((v: any) =>
            v == null ? v : pipedreamCatalogAppResponse.parse(v),
          )
        : (raw['apps'] as any),
      categories: Array.isArray(raw['categories'])
        ? (raw['categories'] as any[]).map((v: any) =>
            v == null ? v : pipedreamCatalogCategoryResponse.parse(v),
          )
        : (raw['categories'] as any),
      fetched_at: raw['fetched_at'],
    };
  },
  ['apps', 'categories', 'fetched_at'],
);

/**
 * Cast schema for mapping the PipedreamAppCatalog application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pipedreamAppCatalogRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      apps: Array.isArray(raw['apps'])
        ? (raw['apps'] as any[]).map((v: any) =>
            v == null ? v : pipedreamCatalogAppRequest.parse(v),
          )
        : (raw['apps'] as any),
      categories: Array.isArray(raw['categories'])
        ? (raw['categories'] as any[]).map((v: any) =>
            v == null ? v : pipedreamCatalogCategoryRequest.parse(v),
          )
        : (raw['categories'] as any),
      fetched_at: raw['fetched_at'],
    };
  },
  ['apps', 'categories', 'fetched_at'],
);
