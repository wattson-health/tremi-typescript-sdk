import * as core from '../../core';
import { MatchSource, matchSource, matchSourceRequest, matchSourceResponse } from './MatchSource';

/**
 * Only authorized descriptors and qualified source references go to matching.
 */
export interface OfferedMatchSource {
  /** Page field, collection column or supplied fact identity. */
  source: MatchSource;
  /** Approved visible source label. */
  label: string;
  /** Approved enclosing label, without record data. */
  group?: string;
  /** Distinct selected inputs authorized to use this source. */
  input_keys: string[];
}

/**
 * Cast schema for the OfferedMatchSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const offeredMatchSource = core.cast.identity<OfferedMatchSource>();

/**
 * Cast schema for mapping API responses to the OfferedMatchSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const offeredMatchSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['source', 'label', 'group', 'input_keys']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      source: raw['source'] == null ? raw['source'] : matchSourceResponse.parse(raw['source']),
      label: raw['label'],
      group: raw['group'],
      input_keys: raw['input_keys'],
    };
  },
  ['source', 'label', 'input_keys'],
);

/**
 * Cast schema for mapping the OfferedMatchSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const offeredMatchSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      source: raw['source'] == null ? raw['source'] : matchSourceRequest.parse(raw['source']),
      label: raw['label'],
      group: raw['group'],
      input_keys: raw['input_keys'],
    };
  },
  ['source', 'label', 'input_keys'],
);
