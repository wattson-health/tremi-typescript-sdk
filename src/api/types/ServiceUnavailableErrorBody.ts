import * as core from '../../core';
import {
  PublicActionExecution,
  publicActionExecution,
  publicActionExecutionRequest,
  publicActionExecutionResponse,
} from './PublicActionExecution';

export interface ServiceUnavailableErrorBody {
  /** Explanation of the request failure in a form suitable for display or logging. */
  detail: string;
  /** Expose the canonical masked result and controls for an action execution. */
  execution: PublicActionExecution;
}

/**
 * Cast schema for the ServiceUnavailableErrorBody model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const serviceUnavailableErrorBody = core.cast.identity<ServiceUnavailableErrorBody>();

/**
 * Cast schema for mapping API responses to the ServiceUnavailableErrorBody application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const serviceUnavailableErrorBodyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['detail', 'execution']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      detail: raw['detail'],
      execution:
        raw['execution'] == null
          ? raw['execution']
          : publicActionExecutionResponse.parse(raw['execution']),
    };
  },
  ['detail', 'execution'],
);

/**
 * Cast schema for mapping the ServiceUnavailableErrorBody application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const serviceUnavailableErrorBodyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      detail: raw['detail'],
      execution:
        raw['execution'] == null
          ? raw['execution']
          : publicActionExecutionRequest.parse(raw['execution']),
    };
  },
  ['detail', 'execution'],
);
