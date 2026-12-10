import * as core from '../../core';
import { Channel1F2Enum, channel1F2Enum } from './Channel1F2Enum';
import { BlankEnum, blankEnum } from './BlankEnum';

/**
 * Cast schema for the RecipeSlotChannel model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const recipeSlotChannel = core.cast.identity<RecipeSlotChannel>();

/**
 * Transport used for the communication, such as voice, AI text, SMS or email.
 */
export type RecipeSlotChannel = Channel1F2Enum | BlankEnum;

export const recipeSlotChannelResponse = core.cast.identity<RecipeSlotChannel>();

export const recipeSlotChannelRequest = core.cast.identity<RecipeSlotChannel>();
