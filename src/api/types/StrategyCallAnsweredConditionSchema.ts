import * as core from '../../core';

/**
 * Match when a recipient answers an applicable phone pursuit step.

Fields:
  type: Condition discriminator; always ``call_answered``.
  step_keys: Optional phone-step filter. Empty means any phone step.
 */
export interface StrategyCallAnsweredConditionSchema {
  /** Configured outreach steps to which this condition applies. */
  step_keys?: string[];
}

/**
 * Cast schema for the StrategyCallAnsweredConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyCallAnsweredConditionSchema =
  core.cast.identity<StrategyCallAnsweredConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyCallAnsweredConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyCallAnsweredConditionSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['step_keys']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, step_keys: raw['step_keys'] };
}, []);

/**
 * Cast schema for mapping the StrategyCallAnsweredConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyCallAnsweredConditionSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { step_keys: raw['step_keys'] };
}, []);
