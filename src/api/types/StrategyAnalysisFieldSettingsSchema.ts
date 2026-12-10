import * as core from '../../core';
import {
  StrategyAnalysisFieldSettingSchema,
  strategyAnalysisFieldSettingSchema,
  strategyAnalysisFieldSettingSchemaRequest,
  strategyAnalysisFieldSettingSchemaResponse,
} from './StrategyAnalysisFieldSettingSchema';

/**
 * Channel-scoped labels survive agent changes and are frozen with each run.
 */
export interface StrategyAnalysisFieldSettingsSchema {
  /** Configuration used when the automation places or receives a phone call. */
  call?: Record<string, StrategyAnalysisFieldSettingSchema>;
  /** Configuration used for an AI text conversation. */
  chat?: Record<string, StrategyAnalysisFieldSettingSchema>;
}

/**
 * Cast schema for the StrategyAnalysisFieldSettingsSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisFieldSettingsSchema =
  core.cast.identity<StrategyAnalysisFieldSettingsSchema>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisFieldSettingsSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisFieldSettingsSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['call', 'chat']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    call:
      raw['call'] != null
        ? globalThis.Object.fromEntries(
            globalThis.Object.entries(raw['call'] as object).map(([k, v]: [string, any]) => [
              k,
              v == null ? v : strategyAnalysisFieldSettingSchemaResponse.parse(v),
            ]),
          )
        : (raw['call'] as any),
    chat:
      raw['chat'] != null
        ? globalThis.Object.fromEntries(
            globalThis.Object.entries(raw['chat'] as object).map(([k, v]: [string, any]) => [
              k,
              v == null ? v : strategyAnalysisFieldSettingSchemaResponse.parse(v),
            ]),
          )
        : (raw['chat'] as any),
  };
}, []);

/**
 * Cast schema for mapping the StrategyAnalysisFieldSettingsSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisFieldSettingsSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    call:
      raw['call'] != null
        ? globalThis.Object.fromEntries(
            globalThis.Object.entries(raw['call'] as object).map(([k, v]: [string, any]) => [
              k,
              v == null ? v : strategyAnalysisFieldSettingSchemaRequest.parse(v),
            ]),
          )
        : (raw['call'] as any),
    chat:
      raw['chat'] != null
        ? globalThis.Object.fromEntries(
            globalThis.Object.entries(raw['chat'] as object).map(([k, v]: [string, any]) => [
              k,
              v == null ? v : strategyAnalysisFieldSettingSchemaRequest.parse(v),
            ]),
          )
        : (raw['chat'] as any),
  };
}, []);
