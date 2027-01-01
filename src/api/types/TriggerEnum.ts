import * as core from '../../core';

export const TriggerEnum = {
  Automatic: 'automatic',
  Explicit: 'explicit',
} as const;

export type TriggerEnum = (typeof TriggerEnum)[keyof typeof TriggerEnum];

export const triggerEnum = core.cast.identity<TriggerEnum>();
