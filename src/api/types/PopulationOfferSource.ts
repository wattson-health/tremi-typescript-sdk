import * as core from '../../core';
import {
  FieldSource as _FieldSource,
  fieldSource,
  fieldSourceRequest,
  fieldSourceResponse,
} from './FieldSource';
import {
  FactSource as _FactSource,
  factSource,
  factSourceRequest,
  factSourceResponse,
} from './FactSource';

/**
 * Cast schema for the PopulationOfferSource model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const populationOfferSource = core.cast.identity<PopulationOfferSource>();

/**
 * Qualified or supplied source.
 */
export type PopulationOfferSource = PopulationOfferSource.Field | PopulationOfferSource.Fact;

export namespace PopulationOfferSource {
  export interface Field extends _FieldSource {
    type: 'field';
  }
  export interface Fact extends _FactSource {
    type: 'fact';
  }
}

export const populationOfferSourceResponse = core.cast.identity<PopulationOfferSource>();

export const populationOfferSourceRequest = core.cast.identity<PopulationOfferSource>();
