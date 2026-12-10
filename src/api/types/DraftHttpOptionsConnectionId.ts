import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftHttpOptionsConnectionId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftHttpOptionsConnectionId = core.cast.identity<DraftHttpOptionsConnectionId>();

/**
 * UUID of the saved provider connection that authorizes this operation.
 */
export type DraftHttpOptionsConnectionId = string | DraftResourceReference;

export const draftHttpOptionsConnectionIdResponse =
  core.cast.identity<DraftHttpOptionsConnectionId>();

export const draftHttpOptionsConnectionIdRequest =
  core.cast.identity<DraftHttpOptionsConnectionId>();
