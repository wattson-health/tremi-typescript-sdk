import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftRetellObjectiveAgentId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftRetellObjectiveAgentId = core.cast.identity<DraftRetellObjectiveAgentId>();

/**
 * Provider identifier for the Retell agent that will handle the selected channel.
 */
export type DraftRetellObjectiveAgentId = string | DraftResourceReference;

export const draftRetellObjectiveAgentIdResponse =
  core.cast.identity<DraftRetellObjectiveAgentId>();

export const draftRetellObjectiveAgentIdRequest = core.cast.identity<DraftRetellObjectiveAgentId>();
