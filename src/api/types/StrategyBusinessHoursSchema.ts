import * as core from '../../core';
import {
  StrategyBusinessHoursDaySchema,
  strategyBusinessHoursDaySchema,
  strategyBusinessHoursDaySchemaRequest,
  strategyBusinessHoursDaySchemaResponse,
} from './StrategyBusinessHoursDaySchema';

/**
 * Interpret weekly windows and excluded dates in a fixed IANA timezone.
 */
export interface StrategyBusinessHoursSchema {
  /** Recurring availability windows by day of the week. */
  weekly_schedule: StrategyBusinessHoursDaySchema[];
  /** Local calendar dates on which outreach is unavailable. */
  excluded_dates?: string[];
  /** IANA timezone used to interpret local dates and times. */
  timezone: string;
}

/**
 * Cast schema for the StrategyBusinessHoursSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyBusinessHoursSchema = core.cast.identity<StrategyBusinessHoursSchema>();

/**
 * Cast schema for mapping API responses to the StrategyBusinessHoursSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyBusinessHoursSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['weekly_schedule', 'excluded_dates', 'timezone']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      weekly_schedule: Array.isArray(raw['weekly_schedule'])
        ? (raw['weekly_schedule'] as any[]).map((v: any) =>
            v == null ? v : strategyBusinessHoursDaySchemaResponse.parse(v),
          )
        : (raw['weekly_schedule'] as any),
      excluded_dates: raw['excluded_dates'],
      timezone: raw['timezone'],
    };
  },
  ['weekly_schedule', 'timezone'],
);

/**
 * Cast schema for mapping the StrategyBusinessHoursSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyBusinessHoursSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      weekly_schedule: Array.isArray(raw['weekly_schedule'])
        ? (raw['weekly_schedule'] as any[]).map((v: any) =>
            v == null ? v : strategyBusinessHoursDaySchemaRequest.parse(v),
          )
        : (raw['weekly_schedule'] as any),
      excluded_dates: raw['excluded_dates'],
      timezone: raw['timezone'],
    };
  },
  ['weekly_schedule', 'timezone'],
);
