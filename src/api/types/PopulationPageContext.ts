import * as core from '../../core';
import {
  PopulationPage,
  populationPage,
  populationPageRequest,
  populationPageResponse,
} from './PopulationPage';

/**
 * Ordered page descriptors, preserving the explicit active page.
 */
export interface PopulationPageContext {
  /** Authorized descriptor pages in capture order. Use the effective page_capture node and UTF-8 evidence limits across all pages. Defaults are 16,384 nodes and 1 MiB. Absolute ceilings are 32,768 nodes and 2 MiB. */
  pages: PopulationPage[];
  /** Exact included page to use for active suggestions. Omission selects no active page. */
  active_page_ref?: string;
}

/**
 * Cast schema for the PopulationPageContext model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationPageContext = core.cast.identity<PopulationPageContext>();

/**
 * Cast schema for mapping API responses to the PopulationPageContext application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationPageContextResponse = core.cast.object(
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
        ? (raw['pages'] as any[]).map((v: any) => (v == null ? v : populationPageResponse.parse(v)))
        : (raw['pages'] as any),
      active_page_ref: raw['active_page_ref'],
    };
  },
  ['pages'],
);

/**
 * Cast schema for mapping the PopulationPageContext application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationPageContextRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      pages: Array.isArray(raw['pages'])
        ? (raw['pages'] as any[]).map((v: any) => (v == null ? v : populationPageRequest.parse(v)))
        : (raw['pages'] as any),
      active_page_ref: raw['active_page_ref'],
    };
  },
  ['pages'],
);
