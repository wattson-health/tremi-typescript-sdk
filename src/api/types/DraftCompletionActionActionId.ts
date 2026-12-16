import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftCompletionActionActionId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionActionId = core.cast.identity<DraftCompletionActionActionId>();

/**
 * UUID of the saved configured capability to use. Required when type is capability.
 */
export type DraftCompletionActionActionId = string | DraftResourceReference;

export const draftCompletionActionActionIdResponse =
  core.cast.identity<DraftCompletionActionActionId>();

export const draftCompletionActionActionIdRequest =
  core.cast.identity<DraftCompletionActionActionId>();
