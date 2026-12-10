import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftSendersEmailId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSendersEmailId = core.cast.identity<DraftSendersEmailId>();

/**
 * ID of the verified email address selected for sending.
 */
export type DraftSendersEmailId = string | DraftResourceReference;

export const draftSendersEmailIdResponse = core.cast.identity<DraftSendersEmailId>();

export const draftSendersEmailIdRequest = core.cast.identity<DraftSendersEmailId>();
