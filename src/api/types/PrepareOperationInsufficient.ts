import * as core from '../../core';
import {
  PrepareOperationInsufficientStatusEnum,
  prepareOperationInsufficientStatusEnum,
} from './PrepareOperationInsufficientStatusEnum';

export interface PrepareOperationInsufficient {
  /** Request identity supplied by the caller. */
  request_id: string;
  /** * `insufficient` - insufficient */
  status: 'insufficient';
  /** Why the selected evidence cannot support a proposal. */
  reason: string;
}

/**
 * Cast schema for the PrepareOperationInsufficient model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const prepareOperationInsufficient = core.cast.identity<PrepareOperationInsufficient>();

/**
 * Cast schema for mapping API responses to the PrepareOperationInsufficient application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const prepareOperationInsufficientResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['request_id', 'status', 'reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      request_id: raw['request_id'],
      status: raw['status'],
      reason: raw['reason'],
    };
  },
  ['request_id', 'status', 'reason'],
);

/**
 * Cast schema for mapping the PrepareOperationInsufficient application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const prepareOperationInsufficientRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { request_id: raw['request_id'], status: raw['status'], reason: raw['reason'] };
  },
  ['request_id', 'status', 'reason'],
);
