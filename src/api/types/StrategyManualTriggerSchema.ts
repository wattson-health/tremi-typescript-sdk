import * as core from '../../core';

/**
 * Define a trigger for a run started explicitly through the API.

Tremi checks access on each run request. The trigger stores no credentials.
 */
export type StrategyManualTriggerSchema = {};

/**
 * Cast schema for the StrategyManualTriggerSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyManualTriggerSchema = core.cast.identity<StrategyManualTriggerSchema>();

/**
 * Cast schema for mapping API responses to the StrategyManualTriggerSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyManualTriggerSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras };
}, []);

/**
 * Cast schema for mapping the StrategyManualTriggerSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyManualTriggerSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {};
}, []);
