import * as core from '../../core';

/**
 * Populate a completion-action property from a normalized run input.

Fields:
  type: Value-source discriminator; always ``run_input``.
  input_key: Declared Strategy input whose captured value should be passed.
 */
export interface StrategyRunInputActionValueSourceSchema {
  /** Key of the declared automation input that supplies this value. */
  input_key: string;
}

/**
 * Cast schema for the StrategyRunInputActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRunInputActionValueSourceSchema =
  core.cast.identity<StrategyRunInputActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyRunInputActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRunInputActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['input_key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, input_key: raw['input_key'] };
  },
  ['input_key'],
);

/**
 * Cast schema for mapping the StrategyRunInputActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRunInputActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { input_key: raw['input_key'] };
  },
  ['input_key'],
);
