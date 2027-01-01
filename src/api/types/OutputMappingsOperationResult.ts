import * as core from '../../core';
import {
  OutputMapping,
  outputMapping,
  outputMappingRequest,
  outputMappingResponse,
} from './OutputMapping';

/**
 * One-to-one reviewable associations without finding values.
 */
export interface OutputMappingsOperationResult {
  /** Reviewed finding destinations, in selection order. */
  mappings: OutputMapping[];
}

/**
 * Cast schema for the OutputMappingsOperationResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const outputMappingsOperationResult = core.cast.identity<OutputMappingsOperationResult>();

/**
 * Cast schema for mapping API responses to the OutputMappingsOperationResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const outputMappingsOperationResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['mappings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      mappings: Array.isArray(raw['mappings'])
        ? (raw['mappings'] as any[]).map((v: any) =>
            v == null ? v : outputMappingResponse.parse(v),
          )
        : (raw['mappings'] as any),
    };
  },
  ['mappings'],
);

/**
 * Cast schema for mapping the OutputMappingsOperationResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const outputMappingsOperationResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      mappings: Array.isArray(raw['mappings'])
        ? (raw['mappings'] as any[]).map((v: any) =>
            v == null ? v : outputMappingRequest.parse(v),
          )
        : (raw['mappings'] as any),
    };
  },
  ['mappings'],
);
