import * as core from '../../core';

/**
 * Read earlier successful output or an explicitly supplied manual-skip result.
 */
export interface StrategyActionResultValueSourceSchema {
  /** Key of an action in the automation's configuration. */
  action_key: string;
  /** Path within a JSON value used to locate a nested field. */
  json_path: string;
}

/**
 * Cast schema for the StrategyActionResultValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActionResultValueSourceSchema =
  core.cast.identity<StrategyActionResultValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyActionResultValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActionResultValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['action_key', 'json_path']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, action_key: raw['action_key'], json_path: raw['json_path'] };
  },
  ['action_key', 'json_path'],
);

/**
 * Cast schema for mapping the StrategyActionResultValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActionResultValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { action_key: raw['action_key'], json_path: raw['json_path'] };
  },
  ['action_key', 'json_path'],
);
