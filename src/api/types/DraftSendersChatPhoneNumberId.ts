import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftSendersChatPhoneNumberId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSendersChatPhoneNumberId = core.cast.identity<DraftSendersChatPhoneNumberId>();

/**
 * ID of the phone number available for AI text conversations.
 */
export type DraftSendersChatPhoneNumberId = number | DraftResourceReference;

export const draftSendersChatPhoneNumberIdResponse =
  core.cast.identity<DraftSendersChatPhoneNumberId>();

export const draftSendersChatPhoneNumberIdRequest =
  core.cast.identity<DraftSendersChatPhoneNumberId>();
