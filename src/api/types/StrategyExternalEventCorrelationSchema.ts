import * as core from '../../core';

/**
 * Correlate a delivered external event to the correct Strategy run.

Fields:
  run_input: Required scalar Strategy input captured on the target run.
  event_json_path: Restricted JSONPath locating the matching event value.
 */
export interface StrategyExternalEventCorrelationSchema {
  /** Name of the frozen run input matched against the incoming event. */
  run_input: string;
  /** Path to the value to read from the event payload. */
  event_json_path: string;
}

/**
 * Cast schema for the StrategyExternalEventCorrelationSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyExternalEventCorrelationSchema =
  core.cast.identity<StrategyExternalEventCorrelationSchema>();

/**
 * Cast schema for mapping API responses to the StrategyExternalEventCorrelationSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyExternalEventCorrelationSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['run_input', 'event_json_path']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, run_input: raw['run_input'], event_json_path: raw['event_json_path'] };
  },
  ['run_input', 'event_json_path'],
);

/**
 * Cast schema for mapping the StrategyExternalEventCorrelationSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyExternalEventCorrelationSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { run_input: raw['run_input'], event_json_path: raw['event_json_path'] };
  },
  ['run_input', 'event_json_path'],
);
