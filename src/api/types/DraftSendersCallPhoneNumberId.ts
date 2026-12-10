import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftSendersCallPhoneNumberId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSendersCallPhoneNumberId = core.cast.identity<DraftSendersCallPhoneNumberId>();

/**
 * ID of the phone number used for voice calls.
 */
export type DraftSendersCallPhoneNumberId = number | DraftResourceReference;

export const draftSendersCallPhoneNumberIdResponse =
  core.cast.identity<DraftSendersCallPhoneNumberId>();

export const draftSendersCallPhoneNumberIdRequest =
  core.cast.identity<DraftSendersCallPhoneNumberId>();
