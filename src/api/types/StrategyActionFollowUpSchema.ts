import * as core from '../../core';

/**
 * Start another run of this Strategy after a matching successful action.

The result path is read from the action's normalized payload. The retry count
is a declared integer run input, copied and incremented on each successor.
 */
export interface StrategyActionFollowUpSchema {
  /** Path to the desired value in a prior action result. */
  result_json_path: string;
  /** Value the rule compares against the current input or observation. */
  equals: string;
  /** Automation input used to track the number of follow-up attempts in the workflow. */
  retry_count_input: string;
  /** Maximum extra attempts allowed after the first attempt. */
  max_retries: number;
  /** Number of days to wait before creating or executing the scheduled work. */
  delay_days: number;
}

/**
 * Cast schema for the StrategyActionFollowUpSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyActionFollowUpSchema = core.cast.identity<StrategyActionFollowUpSchema>();

/**
 * Cast schema for mapping API responses to the StrategyActionFollowUpSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyActionFollowUpSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'result_json_path',
      'equals',
      'retry_count_input',
      'max_retries',
      'delay_days',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      result_json_path: raw['result_json_path'],
      equals: raw['equals'],
      retry_count_input: raw['retry_count_input'],
      max_retries: raw['max_retries'],
      delay_days: raw['delay_days'],
    };
  },
  ['result_json_path', 'equals', 'retry_count_input', 'max_retries', 'delay_days'],
);

/**
 * Cast schema for mapping the StrategyActionFollowUpSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyActionFollowUpSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      result_json_path: raw['result_json_path'],
      equals: raw['equals'],
      retry_count_input: raw['retry_count_input'],
      max_retries: raw['max_retries'],
      delay_days: raw['delay_days'],
    };
  },
  ['result_json_path', 'equals', 'retry_count_input', 'max_retries', 'delay_days'],
);
