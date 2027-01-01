import * as core from '../../core';
import {
  RecordDiscoveryNode,
  recordDiscoveryNode,
  recordDiscoveryNodeRequest,
  recordDiscoveryNodeResponse,
} from './RecordDiscoveryNode';

/**
 * Value-free page evidence with ordered structural observations.
 */
export interface RecordDiscoveryPage {
  /** Opaque identity within this request, independent of browser state. */
  ref: string;
  /** Canonical HTTP or HTTPS origin without a path. */
  origin: string;
  /** Optional structural layout identity. */
  layout?: string;
  /** Rendered page title. */
  title?: string;
  /** Observed structure, including generic containers, in capture order. */
  nodes: RecordDiscoveryNode[];
  /** True if all authorized visible evidence was captured. */
  complete: boolean;
  /** Known omissions or truncation reasons, in capture order. */
  omissions?: string[];
}

/**
 * Cast schema for the RecordDiscoveryPage model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recordDiscoveryPage = core.cast.identity<RecordDiscoveryPage>();

/**
 * Cast schema for mapping API responses to the RecordDiscoveryPage application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recordDiscoveryPageResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'ref',
      'origin',
      'layout',
      'title',
      'nodes',
      'complete',
      'omissions',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      ref: raw['ref'],
      origin: raw['origin'],
      layout: raw['layout'],
      title: raw['title'],
      nodes: Array.isArray(raw['nodes'])
        ? (raw['nodes'] as any[]).map((v: any) =>
            v == null ? v : recordDiscoveryNodeResponse.parse(v),
          )
        : (raw['nodes'] as any),
      complete: raw['complete'],
      omissions: raw['omissions'],
    };
  },
  ['ref', 'origin', 'nodes', 'complete'],
);

/**
 * Cast schema for mapping the RecordDiscoveryPage application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recordDiscoveryPageRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ref: raw['ref'],
      origin: raw['origin'],
      layout: raw['layout'],
      title: raw['title'],
      nodes: Array.isArray(raw['nodes'])
        ? (raw['nodes'] as any[]).map((v: any) =>
            v == null ? v : recordDiscoveryNodeRequest.parse(v),
          )
        : (raw['nodes'] as any),
      complete: raw['complete'],
      omissions: raw['omissions'],
    };
  },
  ['ref', 'origin', 'nodes', 'complete'],
);
