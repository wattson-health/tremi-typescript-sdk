import * as core from '../../core';

export const PopulationInputStateStateEnum = {
  Blank: 'blank',
  Filled: 'filled',
  Manual: 'manual',
  Cleared: 'cleared',
  Locked: 'locked',
} as const;

export type PopulationInputStateStateEnum =
  (typeof PopulationInputStateStateEnum)[keyof typeof PopulationInputStateStateEnum];

export const populationInputStateStateEnum = core.cast.identity<PopulationInputStateStateEnum>();
