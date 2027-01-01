import * as core from '../../core';
import {
  OperationMatchSource,
  operationMatchSource,
  operationMatchSourceRequest,
  operationMatchSourceResponse,
} from './OperationMatchSource';

/**
 * One exact source association for a requested input key.
 */
export interface OperationMatch {
  /** Requested input key. */
  key: string;
  /** Page-qualified or explicitly supplied source. */
  source: OperationMatchSource;
  /** Why this source fits. */
  reason: string;
  /** Whether the match needs an explicit review. */
  uncertain: boolean;
}

export namespace OperationMatch {
  export type Source = OperationMatchSource;
}

/**
 * Cast schema for the OperationMatch model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const operationMatch = core.cast.identity<OperationMatch>();

/**
 * Cast schema for mapping API responses to the OperationMatch application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const operationMatchResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'source', 'reason', 'uncertain']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      source: raw['source'],
      reason: raw['reason'],
      uncertain: raw['uncertain'],
    };
  },
  ['key', 'source', 'reason', 'uncertain'],
);

/**
 * Cast schema for mapping the OperationMatch application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const operationMatchRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      source: raw['source'],
      reason: raw['reason'],
      uncertain: raw['uncertain'],
    };
  },
  ['key', 'source', 'reason', 'uncertain'],
);
