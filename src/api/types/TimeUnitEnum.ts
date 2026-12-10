import * as core from '../../core';

export const TimeUnitEnum = {
  Minutes: 'minutes',
  Hours: 'hours',
  Days: 'days',
} as const;

export type TimeUnitEnum = (typeof TimeUnitEnum)[keyof typeof TimeUnitEnum];

export const timeUnitEnum = core.cast.identity<TimeUnitEnum>();
