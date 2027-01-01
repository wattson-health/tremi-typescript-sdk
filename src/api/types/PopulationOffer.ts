import * as core from '../../core';
import {
  PopulationOfferSource,
  populationOfferSource,
  populationOfferSourceRequest,
  populationOfferSourceResponse,
} from './PopulationOfferSource';
import { UseEnum, useEnum } from './UseEnum';
import { PopulationOfferConversion, populationOfferConversion } from './PopulationOfferConversion';

/**
 * One usable qualified source, never a converted or observed private value.
 */
export interface PopulationOffer {
  /** Qualified or supplied source. */
  source: PopulationOfferSource;
  use: UseEnum;
  /** Whether this offer can only be reviewed. */
  uncertain: boolean;
  /** Explanation when supplied. */
  reason?: string | null;
  /** Optional closed name-part conversion. */
  conversion?: PopulationOfferConversion | null;
  /** User-facing indication of a confirmed relationship. */
  saved?: boolean | null;
}

export namespace PopulationOffer {
  export type Source = PopulationOfferSource;
  export type Conversion = PopulationOfferConversion;
  export const Conversion = PopulationOfferConversion;
}

/**
 * Cast schema for the PopulationOffer model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationOffer = core.cast.identity<PopulationOffer>();

/**
 * Cast schema for mapping API responses to the PopulationOffer application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationOfferResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'source',
      'use',
      'uncertain',
      'reason',
      'conversion',
      'saved',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      source: raw['source'],
      use: raw['use'],
      uncertain: raw['uncertain'],
      reason: raw['reason'],
      conversion: raw['conversion'],
      saved: raw['saved'],
    };
  },
  ['source', 'use', 'uncertain'],
);

/**
 * Cast schema for mapping the PopulationOffer application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationOfferRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      source: raw['source'],
      use: raw['use'],
      uncertain: raw['uncertain'],
      reason: raw['reason'],
      conversion: raw['conversion'],
      saved: raw['saved'],
    };
  },
  ['source', 'use', 'uncertain'],
);
