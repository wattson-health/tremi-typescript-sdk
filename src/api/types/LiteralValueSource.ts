import * as core from '../../core';
import { LiteralValueSourceType, literalValueSourceType } from './LiteralValueSourceType';
import {
  LiteralValueSourceValue,
  literalValueSourceValue,
  literalValueSourceValueRequest,
  literalValueSourceValueResponse,
} from './LiteralValueSourceValue';

/**
 * Use an explicitly authored literal, including a literal null.
 */
export interface LiteralValueSource {
  /** Use the supplied constant. */
  type: 'literal';
  /** Exact scalar constant, including null. */
  value: LiteralValueSourceValue | null;
}

export namespace LiteralValueSource {
  export type Type = LiteralValueSourceType;
  export const Type = LiteralValueSourceType;
  export type Value = LiteralValueSourceValue;
}

/**
 * Cast schema for the LiteralValueSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const literalValueSource = core.cast.identity<LiteralValueSource>();

/**
 * Cast schema for mapping API responses to the LiteralValueSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const literalValueSourceResponse = core.cast.object(
  (raw: any): any => {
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
  },
  ['type', 'value'],
);

/**
 * Cast schema for mapping the LiteralValueSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const literalValueSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], value: raw['value'] };
  },
  ['type', 'value'],
);
