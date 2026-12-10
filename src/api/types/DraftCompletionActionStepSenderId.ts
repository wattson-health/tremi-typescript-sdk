import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftCompletionActionStepSenderId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionStepSenderId =
  core.cast.identity<DraftCompletionActionStepSenderId>();

/**
 * Identifier of the authorized sender used for the selected channel.
 */
export type DraftCompletionActionStepSenderId = string | DraftResourceReference;

export const draftCompletionActionStepSenderIdResponse =
  core.cast.identity<DraftCompletionActionStepSenderId>();

export const draftCompletionActionStepSenderIdRequest =
  core.cast.identity<DraftCompletionActionStepSenderId>();
