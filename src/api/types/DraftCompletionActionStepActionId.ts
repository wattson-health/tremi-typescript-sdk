import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftCompletionActionStepActionId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionStepActionId =
  core.cast.identity<DraftCompletionActionStepActionId>();

/**
 * UUID of the saved configured capability to use. Required when type is capability.
 */
export type DraftCompletionActionStepActionId = string | DraftResourceReference;

export const draftCompletionActionStepActionIdResponse =
  core.cast.identity<DraftCompletionActionStepActionId>();

export const draftCompletionActionStepActionIdRequest =
  core.cast.identity<DraftCompletionActionStepActionId>();
