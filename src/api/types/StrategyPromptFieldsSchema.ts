import * as core from '../../core';

/**
 * Instructions for an explicitly selected managed agent.

Absence retains legacy dispatch behavior. An explicit object, including empty
strings, opts an edited step into the opening/focus/closing contract.
 */
export interface StrategyPromptFieldsSchema {
  /** Opening line or instruction used when the conversation begins. */
  opening?: string;
  /** Key instructions or topics the agent should address in the conversation. */
  focus_points?: string;
  /** Instructions or message to use at the end of the outgoing conversation. */
  closing?: string;
}

/**
 * Cast schema for the StrategyPromptFieldsSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyPromptFieldsSchema = core.cast.identity<StrategyPromptFieldsSchema>();

/**
 * Cast schema for mapping API responses to the StrategyPromptFieldsSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyPromptFieldsSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['opening', 'focus_points', 'closing']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    opening: raw['opening'],
    focus_points: raw['focus_points'],
    closing: raw['closing'],
  };
}, []);

/**
 * Cast schema for mapping the StrategyPromptFieldsSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyPromptFieldsSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { opening: raw['opening'], focus_points: raw['focus_points'], closing: raw['closing'] };
}, []);
