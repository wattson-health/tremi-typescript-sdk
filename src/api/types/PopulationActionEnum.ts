import * as core from '../../core';

export const PopulationActionEnum = {
  Fill: 'fill',
  Suggest: 'suggest',
} as const;

export type PopulationActionEnum = (typeof PopulationActionEnum)[keyof typeof PopulationActionEnum];

export const populationActionEnum = core.cast.identity<PopulationActionEnum>();
