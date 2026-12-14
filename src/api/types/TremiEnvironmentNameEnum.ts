import * as core from '../../core';

export const TremiEnvironmentNameEnum = {
  Local: 'local',
  Staging: 'staging',
  Production: 'production',
} as const;

export type TremiEnvironmentNameEnum =
  (typeof TremiEnvironmentNameEnum)[keyof typeof TremiEnvironmentNameEnum];

export const tremiEnvironmentNameEnum = core.cast.identity<TremiEnvironmentNameEnum>();
