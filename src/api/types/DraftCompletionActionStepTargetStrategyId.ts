import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftCompletionActionStepTargetStrategyId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionStepTargetStrategyId =
  core.cast.identity<DraftCompletionActionStepTargetStrategyId>();

/**
 * Target automation UUID for a run_workflow action. You can save a draft target, but it must be enabled when the action runs. Map destination names to its published input contract.
 */
export type DraftCompletionActionStepTargetStrategyId = string | DraftResourceReference;

export const draftCompletionActionStepTargetStrategyIdResponse =
  core.cast.identity<DraftCompletionActionStepTargetStrategyId>();

export const draftCompletionActionStepTargetStrategyIdRequest =
  core.cast.identity<DraftCompletionActionStepTargetStrategyId>();
