import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftSendersMessagePhoneNumberId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSendersMessagePhoneNumberId =
  core.cast.identity<DraftSendersMessagePhoneNumberId>();

/**
 * ID of the phone number used to send SMS.
 */
export type DraftSendersMessagePhoneNumberId = number | DraftResourceReference;

export const draftSendersMessagePhoneNumberIdResponse =
  core.cast.identity<DraftSendersMessagePhoneNumberId>();

export const draftSendersMessagePhoneNumberIdRequest =
  core.cast.identity<DraftSendersMessagePhoneNumberId>();
