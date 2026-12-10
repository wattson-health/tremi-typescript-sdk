import * as core from '../../core';

export const EnvironmentEnum = {
  Production: 'production',
  Test: 'test',
} as const;

export type EnvironmentEnum = (typeof EnvironmentEnum)[keyof typeof EnvironmentEnum];

export const environmentEnum = core.cast.identity<EnvironmentEnum>();
