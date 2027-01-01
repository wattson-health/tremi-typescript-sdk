import * as core from '../../core';
import {
  ColumnReference,
  columnReference,
  columnReferenceRequest,
  columnReferenceResponse,
} from './ColumnReference';
import { State75AEnum, state75AEnum } from './State75AEnum';

/**
 * Column-level type evidence without a per-row value matrix.
 */
export interface ColumnCompatibility {
  /** Requested input key. */
  key: string;
  /** A header or a structural representative in an exact collection. */
  source: ColumnReference;
  /** * `compatible` - compatible
   * `missing` - missing
   * `invalid` - invalid
   * `unavailable` - unavailable */
  state: State75AEnum;
  /** Saved relationship key on the authorized automation. Supply with its saved structural reference. */
  relationship?: string;
  /** Confirmed structural reference of this collection column. */
  saved_ref?: string;
}

/**
 * Cast schema for the ColumnCompatibility model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const columnCompatibility = core.cast.identity<ColumnCompatibility>();

/**
 * Cast schema for mapping API responses to the ColumnCompatibility application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const columnCompatibilityResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'source', 'state', 'relationship', 'saved_ref']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : columnReferenceResponse.parse(raw['source']),
      state: raw['state'],
      relationship: raw['relationship'],
      saved_ref: raw['saved_ref'],
    };
  },
  ['key', 'source', 'state'],
);

/**
 * Cast schema for mapping the ColumnCompatibility application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const columnCompatibilityRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : columnReferenceRequest.parse(raw['source']),
      state: raw['state'],
      relationship: raw['relationship'],
      saved_ref: raw['saved_ref'],
    };
  },
  ['key', 'source', 'state'],
);
