import * as core from '../../core';
import {
  NodeReference,
  nodeReference,
  nodeReferenceRequest,
  nodeReferenceResponse,
} from './NodeReference';
import {
  DiscoveredBinding,
  discoveredBinding,
  discoveredBindingRequest,
  discoveredBindingResponse,
} from './DiscoveredBinding';

/**
 * A record represented by its observed boundary and its available values.
 */
export interface DiscoveredRecord {
  /** A portable qualified observation reference. */
  record: NodeReference;
  /** Sources present on this record. Omit the binding for a missing field. */
  bindings: DiscoveredBinding[];
}

/**
 * Cast schema for the DiscoveredRecord model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoveredRecord = core.cast.identity<DiscoveredRecord>();

/**
 * Cast schema for mapping API responses to the DiscoveredRecord application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoveredRecordResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['record', 'bindings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      record: raw['record'] == null ? raw['record'] : nodeReferenceResponse.parse(raw['record']),
      bindings: Array.isArray(raw['bindings'])
        ? (raw['bindings'] as any[]).map((v: any) =>
            v == null ? v : discoveredBindingResponse.parse(v),
          )
        : (raw['bindings'] as any),
    };
  },
  ['record', 'bindings'],
);

/**
 * Cast schema for mapping the DiscoveredRecord application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoveredRecordRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      record: raw['record'] == null ? raw['record'] : nodeReferenceRequest.parse(raw['record']),
      bindings: Array.isArray(raw['bindings'])
        ? (raw['bindings'] as any[]).map((v: any) =>
            v == null ? v : discoveredBindingRequest.parse(v),
          )
        : (raw['bindings'] as any),
    };
  },
  ['record', 'bindings'],
);
