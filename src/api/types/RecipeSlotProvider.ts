import * as core from '../../core';
import { Provider345Enum, provider345Enum } from './Provider345Enum';
import { BlankEnum, blankEnum } from './BlankEnum';

/**
 * Cast schema for the RecipeSlotProvider model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const recipeSlotProvider = core.cast.identity<RecipeSlotProvider>();

/**
 * Integration that owns the selected app, account or component.
 */
export type RecipeSlotProvider = Provider345Enum | BlankEnum;

export const recipeSlotProviderResponse = core.cast.identity<RecipeSlotProvider>();

export const recipeSlotProviderRequest = core.cast.identity<RecipeSlotProvider>();
