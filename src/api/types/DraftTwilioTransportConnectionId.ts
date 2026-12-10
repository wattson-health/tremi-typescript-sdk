import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftTwilioTransportConnectionId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftTwilioTransportConnectionId =
  core.cast.identity<DraftTwilioTransportConnectionId>();

/**
 * UUID of the saved provider connection that authorizes this operation.
 */
export type DraftTwilioTransportConnectionId = string | DraftResourceReference;

export const draftTwilioTransportConnectionIdResponse =
  core.cast.identity<DraftTwilioTransportConnectionId>();

export const draftTwilioTransportConnectionIdRequest =
  core.cast.identity<DraftTwilioTransportConnectionId>();
