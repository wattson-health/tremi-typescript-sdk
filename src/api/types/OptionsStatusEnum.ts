import * as core from '../../core';

export const OptionsStatusEnum = {
  NotApplicable: 'not_applicable',
  Resolved: 'resolved',
  RequiresConfiguration: 'requires_configuration',
  Unavailable: 'unavailable',
} as const;

export type OptionsStatusEnum = (typeof OptionsStatusEnum)[keyof typeof OptionsStatusEnum];

export const optionsStatusEnum = core.cast.identity<OptionsStatusEnum>();
