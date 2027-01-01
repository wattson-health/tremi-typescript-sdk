import * as core from '../../core';
import {
  ColumnReference,
  columnReference,
  columnReferenceRequest,
  columnReferenceResponse,
} from './ColumnReference';

/**
 * A user-selected binding or deliberate clear for this collection.
 */
export interface ColumnChoice {
  /** Input key affected by this choice. */
  key: string;
  /** Chosen column or null to clear the binding. */
  source: ColumnReference | null;
}

/**
 * Cast schema for the ColumnChoice model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const columnChoice = core.cast.identity<ColumnChoice>();

/**
 * Cast schema for mapping API responses to the ColumnChoice application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const columnChoiceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'source']);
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
    };
  },
  ['key', 'source'],
);

/**
 * Cast schema for mapping the ColumnChoice application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const columnChoiceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : columnReferenceRequest.parse(raw['source']),
    };
  },
  ['key', 'source'],
);
