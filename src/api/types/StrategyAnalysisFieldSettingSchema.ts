import * as core from '../../core';

/**
 * Presentation-only field label; never part of a Retell request.
 */
export interface StrategyAnalysisFieldSettingSchema {
  /** User-facing label for this field or resource. */
  display_name?: string;
}

/**
 * Cast schema for the StrategyAnalysisFieldSettingSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisFieldSettingSchema =
  core.cast.identity<StrategyAnalysisFieldSettingSchema>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisFieldSettingSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisFieldSettingSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['display_name']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, display_name: raw['display_name'] };
}, []);

/**
 * Cast schema for mapping the StrategyAnalysisFieldSettingSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisFieldSettingSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { display_name: raw['display_name'] };
}, []);
