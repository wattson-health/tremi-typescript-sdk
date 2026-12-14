import * as core from '../../core';

/**
 * Safe release eligibility and confirmation required for retrying failed effects.
 */
export interface StrategyRunAcknowledgmentState {
  /** Whether the current review revision can be acknowledged. */
  can_acknowledge: boolean;
  /** Whether one or more follow-up actions failed. */
  has_action_failures: boolean;
  /** Whether the operation requires confirming a possible repeat of an external effect. */
  requires_duplicate_confirmation: boolean;
}

/**
 * Cast schema for the StrategyRunAcknowledgmentState model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRunAcknowledgmentState = core.cast.identity<StrategyRunAcknowledgmentState>();

/**
 * Cast schema for mapping API responses to the StrategyRunAcknowledgmentState application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRunAcknowledgmentStateResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'can_acknowledge',
      'has_action_failures',
      'requires_duplicate_confirmation',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      can_acknowledge: raw['can_acknowledge'],
      has_action_failures: raw['has_action_failures'],
      requires_duplicate_confirmation: raw['requires_duplicate_confirmation'],
    };
  },
  ['can_acknowledge', 'has_action_failures', 'requires_duplicate_confirmation'],
);

/**
 * Cast schema for mapping the StrategyRunAcknowledgmentState application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRunAcknowledgmentStateRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      can_acknowledge: raw['can_acknowledge'],
      has_action_failures: raw['has_action_failures'],
      requires_duplicate_confirmation: raw['requires_duplicate_confirmation'],
    };
  },
  ['can_acknowledge', 'has_action_failures', 'requires_duplicate_confirmation'],
);
