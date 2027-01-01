import * as core from '../../core';

/**
 * Authorize evidence belonging to this exact automation.
 */
export interface AnalysisAutomation {
  /** Automation whose run history may be inspected. */
  automation_id: string;
}

/**
 * Cast schema for the AnalysisAutomation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analysisAutomation = core.cast.identity<AnalysisAutomation>();

/**
 * Cast schema for mapping API responses to the AnalysisAutomation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analysisAutomationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['automation_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, automation_id: raw['automation_id'] };
  },
  ['automation_id'],
);

/**
 * Cast schema for mapping the AnalysisAutomation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analysisAutomationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { automation_id: raw['automation_id'] };
  },
  ['automation_id'],
);
