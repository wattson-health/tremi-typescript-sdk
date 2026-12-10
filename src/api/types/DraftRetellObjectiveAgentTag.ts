import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftRetellObjectiveAgentTag model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftRetellObjectiveAgentTag = core.cast.identity<DraftRetellObjectiveAgentTag>();

/**
 * Retell agent release tag to use when resolving a deployed version.
 */
export type DraftRetellObjectiveAgentTag = string | DraftResourceReference;

export const draftRetellObjectiveAgentTagResponse =
  core.cast.identity<DraftRetellObjectiveAgentTag>();

export const draftRetellObjectiveAgentTagRequest =
  core.cast.identity<DraftRetellObjectiveAgentTag>();
