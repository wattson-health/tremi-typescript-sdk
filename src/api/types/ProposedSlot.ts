import * as core from '../../core';
import { State, state } from './State';
import {
  PopulationOffer,
  populationOffer,
  populationOfferRequest,
  populationOfferResponse,
} from './PopulationOffer';

/**
 * An input slot with one or more valid offers.
 */
export interface ProposedSlot {
  /** Input key from the requested row. */
  key: string;
  /** At least one source proposal is available. */
  state: State;
  /** Primary, alternative and review offers when available. */
  offers: PopulationOffer[];
}

/**
 * Cast schema for the ProposedSlot model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const proposedSlot = core.cast.identity<ProposedSlot>();

/**
 * Cast schema for mapping API responses to the ProposedSlot application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const proposedSlotResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'state', 'offers']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      state: raw['state'],
      offers: Array.isArray(raw['offers'])
        ? (raw['offers'] as any[]).map((v: any) =>
            v == null ? v : populationOfferResponse.parse(v),
          )
        : (raw['offers'] as any),
    };
  },
  ['key', 'state', 'offers'],
);

/**
 * Cast schema for mapping the ProposedSlot application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const proposedSlotRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      state: raw['state'],
      offers: Array.isArray(raw['offers'])
        ? (raw['offers'] as any[]).map((v: any) =>
            v == null ? v : populationOfferRequest.parse(v),
          )
        : (raw['offers'] as any),
    };
  },
  ['key', 'state', 'offers'],
);
