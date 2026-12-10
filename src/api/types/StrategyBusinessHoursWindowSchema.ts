import * as core from '../../core';

/**
 * Represent one local-time interval during which pursuit may begin.

Fields:
  start: Inclusive local start time.
  end: Exclusive local end time on the same day.
 */
export interface StrategyBusinessHoursWindowSchema {
  /** Beginning of the local availability window. */
  start: string;
  /** End of the local availability window. */
  end: string;
}

/**
 * Cast schema for the StrategyBusinessHoursWindowSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyBusinessHoursWindowSchema =
  core.cast.identity<StrategyBusinessHoursWindowSchema>();

/**
 * Cast schema for mapping API responses to the StrategyBusinessHoursWindowSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyBusinessHoursWindowSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['start', 'end']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, start: raw['start'], end: raw['end'] };
  },
  ['start', 'end'],
);

/**
 * Cast schema for mapping the StrategyBusinessHoursWindowSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyBusinessHoursWindowSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { start: raw['start'], end: raw['end'] };
  },
  ['start', 'end'],
);
