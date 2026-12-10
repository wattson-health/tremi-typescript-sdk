import * as core from '../../core';
import { ErrorCodeEnum, errorCodeEnum } from './ErrorCodeEnum';
import { BlankEnum, blankEnum } from './BlankEnum';

/**
 * Cast schema for the DraftSetupResourceErrorCode model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSetupResourceErrorCode = core.cast.identity<DraftSetupResourceErrorCode>();

/**
 * Machine-readable classification of the operation's latest error, when available.
 */
export type DraftSetupResourceErrorCode = ErrorCodeEnum | BlankEnum;

export const draftSetupResourceErrorCodeResponse =
  core.cast.identity<DraftSetupResourceErrorCode>();

export const draftSetupResourceErrorCodeRequest = core.cast.identity<DraftSetupResourceErrorCode>();
