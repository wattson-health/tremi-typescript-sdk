import * as core from '../../core';
import { Provider345Enum, provider345Enum } from './Provider345Enum';
import { BlankEnum, blankEnum } from './BlankEnum';

/**
 * Cast schema for the DraftSetupResourceProvider model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSetupResourceProvider = core.cast.identity<DraftSetupResourceProvider>();

/**
 * Integration that owns the selected app, account or component.
 */
export type DraftSetupResourceProvider = Provider345Enum | BlankEnum;

export const draftSetupResourceProviderResponse = core.cast.identity<DraftSetupResourceProvider>();

export const draftSetupResourceProviderRequest = core.cast.identity<DraftSetupResourceProvider>();
