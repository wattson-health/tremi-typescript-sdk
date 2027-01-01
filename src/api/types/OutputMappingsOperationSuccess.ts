import * as core from '../../core';
import {
  OutputMappingsOperationResult,
  outputMappingsOperationResult,
  outputMappingsOperationResultRequest,
  outputMappingsOperationResultResponse,
} from './OutputMappingsOperationResult';
import { StatusE7CEnum, statusE7CEnum } from './StatusE7CEnum';

export interface OutputMappingsOperationSuccess {
  /** One-to-one reviewable associations without finding values. */
  result: OutputMappingsOperationResult;
  /** Request identity supplied by the caller. */
  request_id: string;
  /** * `success` - success */
  status: StatusE7CEnum;
}

/**
 * Cast schema for the OutputMappingsOperationSuccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const outputMappingsOperationSuccess = core.cast.identity<OutputMappingsOperationSuccess>();

/**
 * Cast schema for mapping API responses to the OutputMappingsOperationSuccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const outputMappingsOperationSuccessResponse = core.cast.object(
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
          : outputMappingsOperationResultResponse.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);

/**
 * Cast schema for mapping the OutputMappingsOperationSuccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const outputMappingsOperationSuccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      result:
        raw['result'] == null
          ? raw['result']
          : outputMappingsOperationResultRequest.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);
