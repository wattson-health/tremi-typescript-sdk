import * as core from '../../core';
import {
  SourceReference,
  sourceReference,
  sourceReferenceRequest,
  sourceReferenceResponse,
} from './SourceReference';

/**
 * A stored relationship that the host resolved to one exact offered source.
 */
export interface ConfirmedSource {
  /** Input key confirmed in this relationship. */
  key: string;
  /** A field or supplied fact as the source of a form input. */
  source: SourceReference;
  /** Saved relationship key on the authorized automation. */
  relationship: string;
  /** Durable observation identity recorded in the relationship. */
  saved_ref: string;
}

/**
 * Cast schema for the ConfirmedSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const confirmedSource = core.cast.identity<ConfirmedSource>();

/**
 * Cast schema for mapping API responses to the ConfirmedSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const confirmedSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'source', 'relationship', 'saved_ref']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : sourceReferenceResponse.parse(raw['source']),
      relationship: raw['relationship'],
      saved_ref: raw['saved_ref'],
    };
  },
  ['key', 'source', 'relationship', 'saved_ref'],
);

/**
 * Cast schema for mapping the ConfirmedSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const confirmedSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      source: raw['source'] == null ? raw['source'] : sourceReferenceRequest.parse(raw['source']),
      relationship: raw['relationship'],
      saved_ref: raw['saved_ref'],
    };
  },
  ['key', 'source', 'relationship', 'saved_ref'],
);
