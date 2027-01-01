import * as core from '../../core';
import {
  NodeReference,
  nodeReference,
  nodeReferenceRequest,
  nodeReferenceResponse,
} from './NodeReference';

/**
 * One compatible association in the requested finding order.
 */
export interface OutputMapping {
  /** Exact request-local finding identity, distinct from the finding key. */
  finding_ref: string;
  /** A portable qualified observation reference. */
  destination: NodeReference;
  /** Why this target is compatible with the finding. */
  reason: string;
}

/**
 * Cast schema for the OutputMapping model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const outputMapping = core.cast.identity<OutputMapping>();

/**
 * Cast schema for mapping API responses to the OutputMapping application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const outputMappingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['finding_ref', 'destination', 'reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      finding_ref: raw['finding_ref'],
      destination:
        raw['destination'] == null
          ? raw['destination']
          : nodeReferenceResponse.parse(raw['destination']),
      reason: raw['reason'],
    };
  },
  ['finding_ref', 'destination', 'reason'],
);

/**
 * Cast schema for mapping the OutputMapping application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const outputMappingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      finding_ref: raw['finding_ref'],
      destination:
        raw['destination'] == null
          ? raw['destination']
          : nodeReferenceRequest.parse(raw['destination']),
      reason: raw['reason'],
    };
  },
  ['finding_ref', 'destination', 'reason'],
);
