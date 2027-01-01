import * as core from '../../core';
import {
  PreparedOperationResult,
  preparedOperationResult,
  preparedOperationResultRequest,
  preparedOperationResultResponse,
} from './PreparedOperationResult';
import { StatusE7CEnum, statusE7CEnum } from './StatusE7CEnum';

export interface PrepareOperationSuccess {
  /** Proposed text only, with an optional destination for later approval. */
  result: PreparedOperationResult;
  /** Request identity supplied by the caller. */
  request_id: string;
  /** * `success` - success */
  status: 'success';
}

/**
 * Cast schema for the PrepareOperationSuccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const prepareOperationSuccess = core.cast.identity<PrepareOperationSuccess>();

/**
 * Cast schema for mapping API responses to the PrepareOperationSuccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const prepareOperationSuccessResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['result', 'request_id', 'status']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      result:
        raw['result'] == null
          ? raw['result']
          : preparedOperationResultResponse.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);

/**
 * Cast schema for mapping the PrepareOperationSuccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const prepareOperationSuccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      result:
        raw['result'] == null ? raw['result'] : preparedOperationResultRequest.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);
