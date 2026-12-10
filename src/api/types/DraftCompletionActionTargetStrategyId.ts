import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftCompletionActionTargetStrategyId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionTargetStrategyId =
  core.cast.identity<DraftCompletionActionTargetStrategyId>();

/**
 * UUID of the automation launched by this follow-up action.
 */
export type DraftCompletionActionTargetStrategyId = string | DraftResourceReference;

export const draftCompletionActionTargetStrategyIdResponse =
  core.cast.identity<DraftCompletionActionTargetStrategyId>();

export const draftCompletionActionTargetStrategyIdRequest =
  core.cast.identity<DraftCompletionActionTargetStrategyId>();
