import * as core from '../../core';
import {
  CommunicationDesignOperationResult,
  communicationDesignOperationResult,
  communicationDesignOperationResultRequest,
  communicationDesignOperationResultResponse,
} from './CommunicationDesignOperationResult';
import { StatusE7CEnum, statusE7CEnum } from './StatusE7CEnum';

export interface CommunicationDesignOperationSuccess {
  /** One scoped communication proposal and its native warnings. */
  result: CommunicationDesignOperationResult;
  /** Request identity supplied by the caller. */
  request_id: string;
  /** * `success` - success */
  status: 'success';
}

/**
 * Cast schema for the CommunicationDesignOperationSuccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationDesignOperationSuccess =
  core.cast.identity<CommunicationDesignOperationSuccess>();

/**
 * Cast schema for mapping API responses to the CommunicationDesignOperationSuccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationDesignOperationSuccessResponse = core.cast.object(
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
          : communicationDesignOperationResultResponse.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);

/**
 * Cast schema for mapping the CommunicationDesignOperationSuccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationDesignOperationSuccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      result:
        raw['result'] == null
          ? raw['result']
          : communicationDesignOperationResultRequest.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);
