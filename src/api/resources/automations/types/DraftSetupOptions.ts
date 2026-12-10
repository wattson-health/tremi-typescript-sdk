import * as core from '../../../../core';
import {
  RecipeSlot,
  recipeSlot,
  recipeSlotRequest,
  recipeSlotResponse,
} from '../../../types/RecipeSlot';

/**
 * Read current-org options while finishing an independent workflow draft.
 */
export interface DraftSetupOptions {
  /** A named resource selection supplied by each receiving organization.

connection_slot links provider-owned resources to another selected slot.
Component identity restricts event/action choices without copying credentials. */
  slot: RecipeSlot;
  /** Map from slot names or local aliases to the chosen resource IDs or value sources. */
  bindings?: Record<string, string>;
}

/**
 * Cast schema for the DraftSetupOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftSetupOptions = core.cast.identity<DraftSetupOptions>();

/**
 * Cast schema for mapping API responses to the DraftSetupOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftSetupOptionsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['slot', 'bindings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      slot: raw['slot'] == null ? raw['slot'] : recipeSlotResponse.parse(raw['slot']),
      bindings: raw['bindings'],
    };
  },
  ['slot'],
);

/**
 * Cast schema for mapping the DraftSetupOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftSetupOptionsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      slot: raw['slot'] == null ? raw['slot'] : recipeSlotRequest.parse(raw['slot']),
      bindings: raw['bindings'],
    };
  },
  ['slot'],
);
