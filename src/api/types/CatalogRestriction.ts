import * as core from '../../core';

/**
 * An ordered restriction of the real workspace catalog.
 */
export interface CatalogRestriction {
  /** Distinct allowed automation IDs in tie-break order. Omit for all accessible automations. An empty list offers none. */
  automation_ids?: string[];
}

/**
 * Cast schema for the CatalogRestriction model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const catalogRestriction = core.cast.identity<CatalogRestriction>();

/**
 * Cast schema for mapping API responses to the CatalogRestriction application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const catalogRestrictionResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['automation_ids']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, automation_ids: raw['automation_ids'] };
}, []);

/**
 * Cast schema for mapping the CatalogRestriction application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const catalogRestrictionRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { automation_ids: raw['automation_ids'] };
}, []);
