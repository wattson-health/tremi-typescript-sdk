import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftExternalEventConditionEventId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftExternalEventConditionEventId =
  core.cast.identity<DraftExternalEventConditionEventId>();

/**
 * UUID of the accepted event used by the action or run.
 */
export type DraftExternalEventConditionEventId = string | DraftResourceReference;

export const draftExternalEventConditionEventIdResponse =
  core.cast.identity<DraftExternalEventConditionEventId>();

export const draftExternalEventConditionEventIdRequest =
  core.cast.identity<DraftExternalEventConditionEventId>();
