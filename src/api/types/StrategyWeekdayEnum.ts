import * as core from '../../core';

export const StrategyWeekdayEnum = {
  Monday: 'monday',
  Tuesday: 'tuesday',
  Wednesday: 'wednesday',
  Thursday: 'thursday',
  Friday: 'friday',
  Saturday: 'saturday',
  Sunday: 'sunday',
} as const;

export type StrategyWeekdayEnum = (typeof StrategyWeekdayEnum)[keyof typeof StrategyWeekdayEnum];

export const strategyWeekdayEnum = core.cast.identity<StrategyWeekdayEnum>();
