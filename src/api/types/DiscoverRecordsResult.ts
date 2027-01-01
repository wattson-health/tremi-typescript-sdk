import * as core from '../../core';
import {
  DiscoveredCollection,
  discoveredCollection,
  discoveredCollectionRequest,
  discoveredCollectionResponse,
} from './DiscoveredCollection';

/**
 * Value-free discovery result bound to the supplied capture.
 */
export interface DiscoverRecordsResult {
  /** Collections in observed order. An empty list means no collections were discovered. */
  collections: DiscoveredCollection[];
}

/**
 * Cast schema for the DiscoverRecordsResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoverRecordsResult = core.cast.identity<DiscoverRecordsResult>();

/**
 * Cast schema for mapping API responses to the DiscoverRecordsResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoverRecordsResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['collections']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      collections: Array.isArray(raw['collections'])
        ? (raw['collections'] as any[]).map((v: any) =>
            v == null ? v : discoveredCollectionResponse.parse(v),
          )
        : (raw['collections'] as any),
    };
  },
  ['collections'],
);

/**
 * Cast schema for mapping the DiscoverRecordsResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoverRecordsResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      collections: Array.isArray(raw['collections'])
        ? (raw['collections'] as any[]).map((v: any) =>
            v == null ? v : discoveredCollectionRequest.parse(v),
          )
        : (raw['collections'] as any),
    };
  },
  ['collections'],
);
