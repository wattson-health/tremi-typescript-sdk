import * as core from '../../core';

/**
 * One available source for the records of a single collection.
 */
export interface DiscoveredSource {
  /** Identity unique within this collection. */
  id: string;
  /** Approved field label when available. */
  label: string | null;
  /** Whether the source is eligible for remote input matching. */
  shareable: boolean;
}

/**
 * Cast schema for the DiscoveredSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoveredSource = core.cast.identity<DiscoveredSource>();

/**
 * Cast schema for mapping API responses to the DiscoveredSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoveredSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'label', 'shareable']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], label: raw['label'], shareable: raw['shareable'] };
  },
  ['id', 'label', 'shareable'],
);

/**
 * Cast schema for mapping the DiscoveredSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoveredSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], label: raw['label'], shareable: raw['shareable'] };
  },
  ['id', 'label', 'shareable'],
);
