import * as core from '../../../../core';
import { StrategyActionExecutionResumeRequest } from '../client/requests/StrategyActionExecutionResumeRequest';

/**
 * Identify the exact suspension hold selected for release.
 */
export type { StrategyActionExecutionResumeRequest };

/**
 * Cast schema for the StrategyActionExecutionResumeRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActionExecutionResumeRequest =
  core.cast.identity<StrategyActionExecutionResumeRequest>();

/**
 * Cast schema for mapping API responses to the StrategyActionExecutionResumeRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActionExecutionResumeRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['suspension_paused_at']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, suspension_paused_at: raw['suspension_paused_at'] };
  },
  ['suspension_paused_at'],
);

/**
 * Cast schema for mapping the StrategyActionExecutionResumeRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActionExecutionResumeRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { suspension_paused_at: raw['suspension_paused_at'] };
  },
  ['suspension_paused_at'],
);
