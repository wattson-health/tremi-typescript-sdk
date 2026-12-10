import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftRetellObjectiveAgentVersion model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftRetellObjectiveAgentVersion =
  core.cast.identity<DraftRetellObjectiveAgentVersion>();

/**
 * Numbered Retell agent version, when an explicit version is selected or recorded.
 */
export type DraftRetellObjectiveAgentVersion = number | DraftResourceReference;

export const draftRetellObjectiveAgentVersionResponse =
  core.cast.identity<DraftRetellObjectiveAgentVersion>();

export const draftRetellObjectiveAgentVersionRequest =
  core.cast.identity<DraftRetellObjectiveAgentVersion>();
