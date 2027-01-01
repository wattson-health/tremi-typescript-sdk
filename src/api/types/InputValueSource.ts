import * as core from '../../core';
import { InputValueSourceType, inputValueSourceType } from './InputValueSourceType';

/**
 * Use a declared input without supplying its value.
 */
export interface InputValueSource {
  /** Read a declared run input. */
  type: 'run_input';
  /** Exact key of the declared input. */
  input_key: string;
}

export namespace InputValueSource {
  export type Type = InputValueSourceType;
  export const Type = InputValueSourceType;
}

/**
 * Cast schema for the InputValueSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const inputValueSource = core.cast.identity<InputValueSource>();

/**
 * Cast schema for mapping API responses to the InputValueSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const inputValueSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'input_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, type: raw['type'], input_key: raw['input_key'] };
  },
  ['type', 'input_key'],
);

/**
 * Cast schema for mapping the InputValueSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const inputValueSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], input_key: raw['input_key'] };
  },
  ['type', 'input_key'],
);
