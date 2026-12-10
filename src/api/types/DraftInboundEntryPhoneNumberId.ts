import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftInboundEntryPhoneNumberId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftInboundEntryPhoneNumberId = core.cast.identity<DraftInboundEntryPhoneNumberId>();

/**
 * ID of an organization phone number eligible for this channel.
 */
export type DraftInboundEntryPhoneNumberId = number | DraftResourceReference;

export const draftInboundEntryPhoneNumberIdResponse =
  core.cast.identity<DraftInboundEntryPhoneNumberId>();

export const draftInboundEntryPhoneNumberIdRequest =
  core.cast.identity<DraftInboundEntryPhoneNumberId>();
