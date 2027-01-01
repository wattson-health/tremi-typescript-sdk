import * as core from '../../core';
import {
  DiscoveryResult,
  discoveryResult,
  discoveryResultRequest,
  discoveryResultResponse,
} from './DiscoveryResult';
import { StatusE7CEnum, statusE7CEnum } from './StatusE7CEnum';

export interface DiscoverOperationSuccess {
  /** Ranked suggestions and distinct new ideas. */
  result: DiscoveryResult;
  /** Request identity supplied by the caller. */
  request_id: string;
  /** * `success` - success */
  status: StatusE7CEnum;
}

/**
 * Cast schema for the DiscoverOperationSuccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoverOperationSuccess = core.cast.identity<DiscoverOperationSuccess>();

/**
 * Cast schema for mapping API responses to the DiscoverOperationSuccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoverOperationSuccessResponse = core.cast.object(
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
      result: raw['result'] == null ? raw['result'] : discoveryResultResponse.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);

/**
 * Cast schema for mapping the DiscoverOperationSuccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoverOperationSuccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      result: raw['result'] == null ? raw['result'] : discoveryResultRequest.parse(raw['result']),
      request_id: raw['request_id'],
      status: raw['status'],
    };
  },
  ['result', 'request_id', 'status'],
);
