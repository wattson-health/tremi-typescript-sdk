import * as core from '../../core';
import {
  NodeReference,
  nodeReference,
  nodeReferenceRequest,
  nodeReferenceResponse,
} from './NodeReference';

/**
 * The exact captured observation supplying a source for this record.
 */
export interface DiscoveredBinding {
  /** Source identity in the owning collection. */
  source_id: string;
  /** A portable qualified observation reference. */
  node: NodeReference;
}

/**
 * Cast schema for the DiscoveredBinding model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoveredBinding = core.cast.identity<DiscoveredBinding>();

/**
 * Cast schema for mapping API responses to the DiscoveredBinding application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoveredBindingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['source_id', 'node']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      source_id: raw['source_id'],
      node: raw['node'] == null ? raw['node'] : nodeReferenceResponse.parse(raw['node']),
    };
  },
  ['source_id', 'node'],
);

/**
 * Cast schema for mapping the DiscoveredBinding application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoveredBindingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      source_id: raw['source_id'],
      node: raw['node'] == null ? raw['node'] : nodeReferenceRequest.parse(raw['node']),
    };
  },
  ['source_id', 'node'],
);
