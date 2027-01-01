import * as core from '../../core';

/**
 * Use published, authorized saved relationships for the selected automation.
 */
export interface MappingAutomation {
  /** Automation owning saved relationships and any selected run evidence. */
  automation_id: string;
}

/**
 * Cast schema for the MappingAutomation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const mappingAutomation = core.cast.identity<MappingAutomation>();

/**
 * Cast schema for mapping API responses to the MappingAutomation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const mappingAutomationResponse = core.cast.object(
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
 * Cast schema for mapping the MappingAutomation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const mappingAutomationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { automation_id: raw['automation_id'] };
  },
  ['automation_id'],
);
