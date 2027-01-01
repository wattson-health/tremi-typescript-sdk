import * as core from '../../core';
import {
  OperationMatch,
  operationMatch,
  operationMatchRequest,
  operationMatchResponse,
} from './OperationMatch';
import {
  MatchOperationResultDestination,
  matchOperationResultDestination,
  matchOperationResultDestinationRequest,
  matchOperationResultDestinationResponse,
} from './MatchOperationResultDestination';

/**
 * Ordered matches and an optional destination.
 */
export interface MatchOperationResult {
  /** At most one association per offered input key. */
  matches: OperationMatch[];
  /** Concise explanation of the suggestions. */
  summary: string;
  /** Editable destination or null. */
  destination: MatchOperationResultDestination | null;
}

export namespace MatchOperationResult {
  export interface Destination {
    page_ref: MatchOperationResultDestination['page_ref'];
    ref: MatchOperationResultDestination['ref'];
  }
}

/**
 * Cast schema for the MatchOperationResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const matchOperationResult = core.cast.identity<MatchOperationResult>();

/**
 * Cast schema for mapping API responses to the MatchOperationResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const matchOperationResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['matches', 'summary', 'destination']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      matches: Array.isArray(raw['matches'])
        ? (raw['matches'] as any[]).map((v: any) =>
            v == null ? v : operationMatchResponse.parse(v),
          )
        : (raw['matches'] as any),
      summary: raw['summary'],
      destination:
        raw['destination'] == null
          ? raw['destination']
          : matchOperationResultDestinationResponse.parse(raw['destination']),
    };
  },
  ['matches', 'summary', 'destination'],
);

/**
 * Cast schema for mapping the MatchOperationResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const matchOperationResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      matches: Array.isArray(raw['matches'])
        ? (raw['matches'] as any[]).map((v: any) =>
            v == null ? v : operationMatchRequest.parse(v),
          )
        : (raw['matches'] as any),
      summary: raw['summary'],
      destination:
        raw['destination'] == null
          ? raw['destination']
          : matchOperationResultDestinationRequest.parse(raw['destination']),
    };
  },
  ['matches', 'summary', 'destination'],
);
