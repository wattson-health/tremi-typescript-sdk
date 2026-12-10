import * as core from '../../core';
import { StrategyWeekdayEnum, strategyWeekdayEnum } from './StrategyWeekdayEnum';
import {
  StrategyBusinessHoursWindowSchema,
  strategyBusinessHoursWindowSchema,
  strategyBusinessHoursWindowSchemaRequest,
  strategyBusinessHoursWindowSchemaResponse,
} from './StrategyBusinessHoursWindowSchema';

/**
 * Group non-overlapping pursuit windows for one weekday.

Fields:
  day: Weekday interpreted in the parent schedule's timezone.
  windows: One or more local-time windows ordered during normalization.
 */
export interface StrategyBusinessHoursDaySchema {
  /** Canonical weekday values used by business-hours schedules. */
  day: StrategyWeekdayEnum;
  /** Allowed local time windows for this schedule. */
  windows: StrategyBusinessHoursWindowSchema[];
}

/**
 * Cast schema for the StrategyBusinessHoursDaySchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyBusinessHoursDaySchema = core.cast.identity<StrategyBusinessHoursDaySchema>();

/**
 * Cast schema for mapping API responses to the StrategyBusinessHoursDaySchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyBusinessHoursDaySchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['day', 'windows']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      day: raw['day'],
      windows: Array.isArray(raw['windows'])
        ? (raw['windows'] as any[]).map((v: any) =>
            v == null ? v : strategyBusinessHoursWindowSchemaResponse.parse(v),
          )
        : (raw['windows'] as any),
    };
  },
  ['day', 'windows'],
);

/**
 * Cast schema for mapping the StrategyBusinessHoursDaySchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyBusinessHoursDaySchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      day: raw['day'],
      windows: Array.isArray(raw['windows'])
        ? (raw['windows'] as any[]).map((v: any) =>
            v == null ? v : strategyBusinessHoursWindowSchemaRequest.parse(v),
          )
        : (raw['windows'] as any),
    };
  },
  ['day', 'windows'],
);
