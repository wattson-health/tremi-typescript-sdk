import * as core from '../../core';
import {
  RecordDiscoveryPage,
  recordDiscoveryPage,
  recordDiscoveryPageRequest,
  recordDiscoveryPageResponse,
} from './RecordDiscoveryPage';

/**
 * Capture graphs available to record discovery.
 */
export interface RecordDiscoveryPageContext {
  /** Authorized pages in capture order. Use the effective page_capture node and UTF-8 evidence limits across all pages. Defaults are 16,384 nodes and 1 MiB. Absolute ceilings are 32,768 nodes and 2 MiB. */
  pages: RecordDiscoveryPage[];
  /** Exact included page to use for active suggestions. Omission selects no active page. */
  active_page_ref?: string;
}

/**
 * Cast schema for the RecordDiscoveryPageContext model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recordDiscoveryPageContext = core.cast.identity<RecordDiscoveryPageContext>();

/**
 * Cast schema for mapping API responses to the RecordDiscoveryPageContext application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recordDiscoveryPageContextResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['pages', 'active_page_ref']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      pages: Array.isArray(raw['pages'])
        ? (raw['pages'] as any[]).map((v: any) =>
            v == null ? v : recordDiscoveryPageResponse.parse(v),
          )
        : (raw['pages'] as any),
      active_page_ref: raw['active_page_ref'],
    };
  },
  ['pages'],
);

/**
 * Cast schema for mapping the RecordDiscoveryPageContext application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recordDiscoveryPageContextRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      pages: Array.isArray(raw['pages'])
        ? (raw['pages'] as any[]).map((v: any) =>
            v == null ? v : recordDiscoveryPageRequest.parse(v),
          )
        : (raw['pages'] as any),
      active_page_ref: raw['active_page_ref'],
    };
  },
  ['pages'],
);
