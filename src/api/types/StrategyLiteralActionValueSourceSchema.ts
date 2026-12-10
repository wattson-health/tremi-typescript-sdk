import * as core from '../../core';
import {
  StrategyLiteralActionValueSourceSchemaType,
  strategyLiteralActionValueSourceSchemaType,
} from './StrategyLiteralActionValueSourceSchemaType';

/**
 * Populate an action property with a frozen JSON-compatible literal.

Fields:
  type: Value-source discriminator; always ``literal``.
  value: Literal value captured in the versioned Strategy config.
 */
export interface StrategyLiteralActionValueSourceSchema {
  /** Value-source discriminator. Always `literal`. */
  type?: 'literal';
  value?: unknown;
}

export namespace StrategyLiteralActionValueSourceSchema {
  export type Type = StrategyLiteralActionValueSourceSchemaType;
  export const Type = StrategyLiteralActionValueSourceSchemaType;
}

/**
 * Cast schema for the StrategyLiteralActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyLiteralActionValueSourceSchema =
  core.cast.identity<StrategyLiteralActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyLiteralActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyLiteralActionValueSourceSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['type', 'value']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, type: raw['type'], value: raw['value'] };
}, []);

/**
 * Cast schema for mapping the StrategyLiteralActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyLiteralActionValueSourceSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { type: raw['type'], value: raw['value'] };
}, []);
