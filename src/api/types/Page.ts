import * as core from '../../core';
import { PageNode, pageNode, pageNodeRequest, pageNodeResponse } from './PageNode';
import {
  PageSelection,
  pageSelection,
  pageSelectionRequest,
  pageSelectionResponse,
} from './PageSelection';

/**
 * A single authorized capture. Browser handles and hidden state stay local.
 */
export interface Page {
  /** Opaque identity within this request, independent of browser state. */
  ref: string;
  /** Canonical HTTP or HTTPS origin without a path. */
  origin: string;
  /** Optional structural layout identity. */
  layout?: string;
  /** Rendered page title. */
  title?: string;
  /** Reading order, with parents before descendants. Equal text at different references is distinct. */
  nodes: PageNode[];
  /** True if all authorized visible evidence was captured. */
  complete: boolean;
  /** Known omissions or truncation reasons, in capture order. */
  omissions?: string[];
  /** Selected rendered text and its optional source. */
  selection?: PageSelection;
}

/**
 * Cast schema for the Page model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const page = core.cast.identity<Page>();

/**
 * Cast schema for mapping API responses to the Page application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pageResponse = core.cast.object(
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
      'selection',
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
        ? (raw['nodes'] as any[]).map((v: any) => (v == null ? v : pageNodeResponse.parse(v)))
        : (raw['nodes'] as any),
      complete: raw['complete'],
      omissions: raw['omissions'],
      selection:
        raw['selection'] == null ? raw['selection'] : pageSelectionResponse.parse(raw['selection']),
    };
  },
  ['ref', 'origin', 'nodes', 'complete'],
);

/**
 * Cast schema for mapping the Page application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pageRequest = core.cast.object(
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
        ? (raw['nodes'] as any[]).map((v: any) => (v == null ? v : pageNodeRequest.parse(v)))
        : (raw['nodes'] as any),
      complete: raw['complete'],
      omissions: raw['omissions'],
      selection:
        raw['selection'] == null ? raw['selection'] : pageSelectionRequest.parse(raw['selection']),
    };
  },
  ['ref', 'origin', 'nodes', 'complete'],
);
