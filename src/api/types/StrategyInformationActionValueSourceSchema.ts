import * as core from '../../core';

/**
 * Read a typed value from this action's nonrecursive information registry.
 */
export interface StrategyInformationActionValueSourceSchema {
  /** Name used to refer to this value in mappings or templates. */
  alias: string;
}

/**
 * Cast schema for the StrategyInformationActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyInformationActionValueSourceSchema =
  core.cast.identity<StrategyInformationActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyInformationActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyInformationActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['alias']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, alias: raw['alias'] };
  },
  ['alias'],
);

/**
 * Cast schema for mapping the StrategyInformationActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyInformationActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { alias: raw['alias'] };
  },
  ['alias'],
);
