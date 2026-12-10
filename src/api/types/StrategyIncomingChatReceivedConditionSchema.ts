import * as core from '../../core';

/**
 * Stop outreach when the same contact starts a separate incoming chat.

Only pursuit stop rules may use this condition. ``step_keys`` restricts the
earlier outbound Chat attempts that establish contact; it never attributes
incoming analysis to an authored outbound step. Empty means any Chat attempt.
 */
export interface StrategyIncomingChatReceivedConditionSchema {
  /** Configured outreach steps to which this condition applies. */
  step_keys?: string[];
}

/**
 * Cast schema for the StrategyIncomingChatReceivedConditionSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyIncomingChatReceivedConditionSchema =
  core.cast.identity<StrategyIncomingChatReceivedConditionSchema>();

/**
 * Cast schema for mapping API responses to the StrategyIncomingChatReceivedConditionSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyIncomingChatReceivedConditionSchemaResponse = core.cast.object(
  (raw: any): any => {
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
  },
  [],
);

/**
 * Cast schema for mapping the StrategyIncomingChatReceivedConditionSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyIncomingChatReceivedConditionSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { step_keys: raw['step_keys'] };
  },
  [],
);
