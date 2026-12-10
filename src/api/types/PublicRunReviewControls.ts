import * as core from '../../core';

/**
 * Expose the waiting checkpoint and whether its review can continue.
 */
export interface PublicRunReviewControls {
  /** Whether an action is already running for the current review state. */
  has_in_flight: boolean;
  /** ID of the action that is waiting for the caller's review. */
  review_action_id: string | null;
  /** Whether the current run can restart after review. */
  can_resume_review: boolean;
}

/**
 * Cast schema for the PublicRunReviewControls model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicRunReviewControls = core.cast.identity<PublicRunReviewControls>();

/**
 * Cast schema for mapping API responses to the PublicRunReviewControls application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicRunReviewControlsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'has_in_flight',
      'review_action_id',
      'can_resume_review',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      has_in_flight: raw['has_in_flight'],
      review_action_id: raw['review_action_id'],
      can_resume_review: raw['can_resume_review'],
    };
  },
  ['has_in_flight', 'review_action_id', 'can_resume_review'],
);

/**
 * Cast schema for mapping the PublicRunReviewControls application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicRunReviewControlsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      has_in_flight: raw['has_in_flight'],
      review_action_id: raw['review_action_id'],
      can_resume_review: raw['can_resume_review'],
    };
  },
  ['has_in_flight', 'review_action_id', 'can_resume_review'],
);
