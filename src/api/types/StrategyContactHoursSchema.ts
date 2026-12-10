import * as core from '../../core';
import {
  StrategyBusinessHoursDaySchema,
  strategyBusinessHoursDaySchema,
  strategyBusinessHoursDaySchemaRequest,
  strategyBusinessHoursDaySchemaResponse,
} from './StrategyBusinessHoursDaySchema';

/**
 * Interpret availability using a declared timezone input on each run.

Fields:
  timezone_input: Key of a timezone input. An absent optional value skips
    this restriction; its configured default takes precedence over skipping.
 */
export interface StrategyContactHoursSchema {
  /** Recurring availability windows by day of the week. */
  weekly_schedule: StrategyBusinessHoursDaySchema[];
  /** Local calendar dates on which outreach is unavailable. */
  excluded_dates?: string[];
  /** Key of the input used to find the contact's IANA timezone. */
  timezone_input: string;
}

/**
 * Cast schema for the StrategyContactHoursSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyContactHoursSchema = core.cast.identity<StrategyContactHoursSchema>();

/**
 * Cast schema for mapping API responses to the StrategyContactHoursSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyContactHoursSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['weekly_schedule', 'excluded_dates', 'timezone_input']);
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
      timezone_input: raw['timezone_input'],
    };
  },
  ['weekly_schedule', 'timezone_input'],
);

/**
 * Cast schema for mapping the StrategyContactHoursSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyContactHoursSchemaRequest = core.cast.object(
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
      timezone_input: raw['timezone_input'],
    };
  },
  ['weekly_schedule', 'timezone_input'],
);
