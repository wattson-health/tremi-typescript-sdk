import * as core from '../../core';
import { Finding, finding, findingRequest, findingResponse } from './Finding';

/**
 * Additional findings only, in suggested order.
 */
export interface FindingsResult {
  /** New definitions. An empty list means no further findings are useful. */
  findings: Finding[];
}

/**
 * Cast schema for the FindingsResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const findingsResult = core.cast.identity<FindingsResult>();

/**
 * Cast schema for mapping API responses to the FindingsResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const findingsResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['findings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      findings: Array.isArray(raw['findings'])
        ? (raw['findings'] as any[]).map((v: any) => (v == null ? v : findingResponse.parse(v)))
        : (raw['findings'] as any),
    };
  },
  ['findings'],
);

/**
 * Cast schema for mapping the FindingsResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const findingsResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      findings: Array.isArray(raw['findings'])
        ? (raw['findings'] as any[]).map((v: any) => (v == null ? v : findingRequest.parse(v)))
        : (raw['findings'] as any),
    };
  },
  ['findings'],
);
