import * as core from '../../core';
import {
  ProposedSlot,
  proposedSlot,
  proposedSlotRequest,
  proposedSlotResponse,
} from './ProposedSlot';
import {
  UnresolvedSlot,
  unresolvedSlot,
  unresolvedSlotRequest,
  unresolvedSlotResponse,
} from './UnresolvedSlot';

/**
 * Cast schema for the PopulationRowSlotsItem model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const populationRowSlotsItem = core.cast.identity<PopulationRowSlotsItem>();

export type PopulationRowSlotsItem = ProposedSlot | UnresolvedSlot;

export const populationRowSlotsItemResponse = core.cast.identity<PopulationRowSlotsItem>();

export const populationRowSlotsItemRequest = core.cast.identity<PopulationRowSlotsItem>();
