import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftCompletionActionSenderId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionSenderId = core.cast.identity<DraftCompletionActionSenderId>();

/**
 * Identifier of the authorized sender used for the selected channel.
 */
export type DraftCompletionActionSenderId = string | DraftResourceReference;

export const draftCompletionActionSenderIdResponse =
  core.cast.identity<DraftCompletionActionSenderId>();

export const draftCompletionActionSenderIdRequest =
  core.cast.identity<DraftCompletionActionSenderId>();
