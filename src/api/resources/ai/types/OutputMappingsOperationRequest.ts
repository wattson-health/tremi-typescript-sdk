import * as core from '../../../../core';
import {
  OutputMappingsOperationCase,
  outputMappingsOperationCase,
  outputMappingsOperationCaseRequest,
  outputMappingsOperationCaseResponse,
} from '../../../types/OutputMappingsOperationCase';

export interface OutputMappingsOperationRequest {
  /** Unique request ID. Reuse only for a retry of the identical request. Results are not retained. */
  request_id: string;
  /** Business contract version. Omit for version two. */
  contract_version?: number;
  /** Suggest compatible editable targets for the exact selected findings. */
  case: OutputMappingsOperationCase;
}

/**
 * Cast schema for the OutputMappingsOperationRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const outputMappingsOperationRequest = core.cast.identity<OutputMappingsOperationRequest>();

/**
 * Cast schema for mapping API responses to the OutputMappingsOperationRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const outputMappingsOperationRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['request_id', 'contract_version', 'case']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      request_id: raw['request_id'],
      contract_version: raw['contract_version'],
      case:
        raw['case'] == null ? raw['case'] : outputMappingsOperationCaseResponse.parse(raw['case']),
    };
  },
  ['request_id', 'case'],
);

/**
 * Cast schema for mapping the OutputMappingsOperationRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const outputMappingsOperationRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      request_id: raw['request_id'],
      contract_version: raw['contract_version'],
      case:
        raw['case'] == null ? raw['case'] : outputMappingsOperationCaseRequest.parse(raw['case']),
    };
  },
  ['request_id', 'case'],
);
