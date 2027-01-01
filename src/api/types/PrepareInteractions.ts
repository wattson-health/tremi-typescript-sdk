import * as core from '../../core';
import { PageNodeRef, pageNodeRef, pageNodeRefRequest, pageNodeRefResponse } from './PageNodeRef';

/**
 * Exact edited or selected text and optional destination.
 */
export interface PrepareInteractions {
  /** Exact text edited by the user. Blank explicitly withholds evidence and prevents run fallback. */
  output_text?: string;
  /** Explicitly selected evidence. Blank never widens the scope. */
  selected_text?: string;
  /** Run to resolve from the workspace. May accompany selected text. */
  run_id?: string;
  /** One observed node, qualified by its page even in a single-page collection. */
  destination?: PageNodeRef;
}

/**
 * Cast schema for the PrepareInteractions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const prepareInteractions = core.cast.identity<PrepareInteractions>();

/**
 * Cast schema for mapping API responses to the PrepareInteractions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const prepareInteractionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['output_text', 'selected_text', 'run_id', 'destination']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    output_text: raw['output_text'],
    selected_text: raw['selected_text'],
    run_id: raw['run_id'],
    destination:
      raw['destination'] == null
        ? raw['destination']
        : pageNodeRefResponse.parse(raw['destination']),
  };
}, []);

/**
 * Cast schema for mapping the PrepareInteractions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const prepareInteractionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    output_text: raw['output_text'],
    selected_text: raw['selected_text'],
    run_id: raw['run_id'],
    destination:
      raw['destination'] == null
        ? raw['destination']
        : pageNodeRefRequest.parse(raw['destination']),
  };
}, []);
