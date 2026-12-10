import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftRetellObjectiveConnectionId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftRetellObjectiveConnectionId =
  core.cast.identity<DraftRetellObjectiveConnectionId>();

/**
 * UUID of the saved provider connection that authorizes this operation.
 */
export type DraftRetellObjectiveConnectionId = string | DraftResourceReference;

export const draftRetellObjectiveConnectionIdResponse =
  core.cast.identity<DraftRetellObjectiveConnectionId>();

export const draftRetellObjectiveConnectionIdRequest =
  core.cast.identity<DraftRetellObjectiveConnectionId>();
