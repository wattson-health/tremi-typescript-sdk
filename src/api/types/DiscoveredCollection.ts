import * as core from '../../core';
import {
  NodeReference,
  nodeReference,
  nodeReferenceRequest,
  nodeReferenceResponse,
} from './NodeReference';
import {
  DiscoveredCollectionKindEnum,
  discoveredCollectionKindEnum,
} from './DiscoveredCollectionKindEnum';
import {
  DiscoveredSource,
  discoveredSource,
  discoveredSourceRequest,
  discoveredSourceResponse,
} from './DiscoveredSource';
import {
  DiscoveredRecord,
  discoveredRecord,
  discoveredRecordRequest,
  discoveredRecordResponse,
} from './DiscoveredRecord';

/**
 * Ordered records sharing source identities and an observed collection boundary.
 */
export interface DiscoveredCollection {
  /** A portable qualified observation reference. */
  collection: NodeReference;
  /** Approved heading or group label when available. */
  label: string | null;
  kind: DiscoveredCollectionKindEnum;
  /** Whether the collection may be incomplete due to capture omissions. */
  limited: boolean;
  /** Available sources in stable display order. */
  sources: DiscoveredSource[];
  /** Records in observed reading order. */
  records: DiscoveredRecord[];
}

/**
 * Cast schema for the DiscoveredCollection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoveredCollection = core.cast.identity<DiscoveredCollection>();

/**
 * Cast schema for mapping API responses to the DiscoveredCollection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoveredCollectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'collection',
      'label',
      'kind',
      'limited',
      'sources',
      'records',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      collection:
        raw['collection'] == null
          ? raw['collection']
          : nodeReferenceResponse.parse(raw['collection']),
      label: raw['label'],
      kind: raw['kind'],
      limited: raw['limited'],
      sources: Array.isArray(raw['sources'])
        ? (raw['sources'] as any[]).map((v: any) =>
            v == null ? v : discoveredSourceResponse.parse(v),
          )
        : (raw['sources'] as any),
      records: Array.isArray(raw['records'])
        ? (raw['records'] as any[]).map((v: any) =>
            v == null ? v : discoveredRecordResponse.parse(v),
          )
        : (raw['records'] as any),
    };
  },
  ['collection', 'label', 'kind', 'limited', 'sources', 'records'],
);

/**
 * Cast schema for mapping the DiscoveredCollection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoveredCollectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      collection:
        raw['collection'] == null
          ? raw['collection']
          : nodeReferenceRequest.parse(raw['collection']),
      label: raw['label'],
      kind: raw['kind'],
      limited: raw['limited'],
      sources: Array.isArray(raw['sources'])
        ? (raw['sources'] as any[]).map((v: any) =>
            v == null ? v : discoveredSourceRequest.parse(v),
          )
        : (raw['sources'] as any),
      records: Array.isArray(raw['records'])
        ? (raw['records'] as any[]).map((v: any) =>
            v == null ? v : discoveredRecordRequest.parse(v),
          )
        : (raw['records'] as any),
    };
  },
  ['collection', 'label', 'kind', 'limited', 'sources', 'records'],
);
