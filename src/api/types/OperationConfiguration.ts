import * as core from '../../core';
import { ContractVersionEnum, contractVersionEnum } from './ContractVersionEnum';
import {
  PageCaptureConfig,
  pageCaptureConfig,
  pageCaptureConfigRequest,
  pageCaptureConfigResponse,
} from './PageCaptureConfig';
import {
  AiAvailability,
  aiAvailability,
  aiAvailabilityRequest,
  aiAvailabilityResponse,
} from './AiAvailability';

/**
 * Availability and capture limits for managed operation clients.
 */
export interface OperationConfiguration {
  /** * `2` - 2 */
  contract_version: ContractVersionEnum;
  /** Deployment-owned capture and transport overrides. Omission uses built-in defaults. */
  page_capture?: PageCaptureConfig;
  /** Availability in product order. */
  operations: AiAvailability[];
  /** Client-side features that can run independently of managed inference. */
  local_features: string[];
}

/**
 * Cast schema for the OperationConfiguration model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const operationConfiguration = core.cast.identity<OperationConfiguration>();

/**
 * Cast schema for mapping API responses to the OperationConfiguration application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const operationConfigurationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'contract_version',
      'page_capture',
      'operations',
      'local_features',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      contract_version: raw['contract_version'],
      page_capture:
        raw['page_capture'] == null
          ? raw['page_capture']
          : pageCaptureConfigResponse.parse(raw['page_capture']),
      operations: Array.isArray(raw['operations'])
        ? (raw['operations'] as any[]).map((v: any) =>
            v == null ? v : aiAvailabilityResponse.parse(v),
          )
        : (raw['operations'] as any),
      local_features: raw['local_features'],
    };
  },
  ['contract_version', 'operations', 'local_features'],
);

/**
 * Cast schema for mapping the OperationConfiguration application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const operationConfigurationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      contract_version: raw['contract_version'],
      page_capture:
        raw['page_capture'] == null
          ? raw['page_capture']
          : pageCaptureConfigRequest.parse(raw['page_capture']),
      operations: Array.isArray(raw['operations'])
        ? (raw['operations'] as any[]).map((v: any) =>
            v == null ? v : aiAvailabilityRequest.parse(v),
          )
        : (raw['operations'] as any),
      local_features: raw['local_features'],
    };
  },
  ['contract_version', 'operations', 'local_features'],
);
