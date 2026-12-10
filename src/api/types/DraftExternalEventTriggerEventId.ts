import * as core from '../../core';
import {
  DraftResourceReference,
  draftResourceReference,
  draftResourceReferenceRequest,
  draftResourceReferenceResponse,
} from './DraftResourceReference';

/**
 * Cast schema for the DraftExternalEventTriggerEventId model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftExternalEventTriggerEventId =
  core.cast.identity<DraftExternalEventTriggerEventId>();

/**
 * UUID of the accepted event used by the action or run.
 */
export type DraftExternalEventTriggerEventId = string | DraftResourceReference;

export const draftExternalEventTriggerEventIdResponse =
  core.cast.identity<DraftExternalEventTriggerEventId>();

export const draftExternalEventTriggerEventIdRequest =
  core.cast.identity<DraftExternalEventTriggerEventId>();
