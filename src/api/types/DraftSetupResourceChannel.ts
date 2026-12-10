import * as core from '../../core';
import { Channel1F2Enum, channel1F2Enum } from './Channel1F2Enum';
import { BlankEnum, blankEnum } from './BlankEnum';

/**
 * Cast schema for the DraftSetupResourceChannel model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSetupResourceChannel = core.cast.identity<DraftSetupResourceChannel>();

/**
 * Transport used for the communication, such as voice, AI text, SMS or email.
 */
export type DraftSetupResourceChannel = Channel1F2Enum | BlankEnum;

export const draftSetupResourceChannelResponse = core.cast.identity<DraftSetupResourceChannel>();

export const draftSetupResourceChannelRequest = core.cast.identity<DraftSetupResourceChannel>();
