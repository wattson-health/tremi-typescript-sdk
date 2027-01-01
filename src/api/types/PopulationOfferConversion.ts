import * as core from '../../core';

export const PopulationOfferConversion = {
  FirstName: 'firstName',
  LastName: 'lastName',
} as const;

export type PopulationOfferConversion =
  (typeof PopulationOfferConversion)[keyof typeof PopulationOfferConversion];

export const populationOfferConversion = core.cast.identity<PopulationOfferConversion>();
