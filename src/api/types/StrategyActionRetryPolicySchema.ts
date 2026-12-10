import * as core from '../../core';

/**
 * Configure bounded exponential retries for a completion action.

Fields:
  max_attempts: Total action attempts, including the initial attempt.
  initial_delay_minutes: Delay before the first retry.
  backoff_multiplier: Multiplier applied after each failed attempt.
  max_delay_minutes: Upper bound for an individual retry delay.
 */
export interface StrategyActionRetryPolicySchema {
  /** Maximum total attempts allowed, including the initial attempt. */
  max_attempts?: number;
  /** Minutes to wait before the first eligible attempt. */
  initial_delay_minutes?: number;
  /** Multiplier applied to the retry interval between consecutive attempts. */
  backoff_multiplier?: number;
  /** Maximum retry delay in minutes after applying backoff. */
  max_delay_minutes?: number;
}

/**
 * Cast schema for the StrategyActionRetryPolicySchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActionRetryPolicySchema =
  core.cast.identity<StrategyActionRetryPolicySchema>();

/**
 * Cast schema for mapping API responses to the StrategyActionRetryPolicySchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActionRetryPolicySchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'max_attempts',
    'initial_delay_minutes',
    'backoff_multiplier',
    'max_delay_minutes',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    max_attempts: raw['max_attempts'],
    initial_delay_minutes: raw['initial_delay_minutes'],
    backoff_multiplier: raw['backoff_multiplier'],
    max_delay_minutes: raw['max_delay_minutes'],
  };
}, []);

/**
 * Cast schema for mapping the StrategyActionRetryPolicySchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActionRetryPolicySchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    max_attempts: raw['max_attempts'],
    initial_delay_minutes: raw['initial_delay_minutes'],
    backoff_multiplier: raw['backoff_multiplier'],
    max_delay_minutes: raw['max_delay_minutes'],
  };
}, []);
