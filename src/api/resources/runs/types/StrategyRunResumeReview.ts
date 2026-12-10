import * as core from '../../../../core';
import { StrategyRunResumeReview } from '../client/requests/StrategyRunResumeReview';

/**
 * Bind review approval to one displayed checkpoint and analysis revision.
 */
export type { StrategyRunResumeReview };

/**
 * Cast schema for the StrategyRunResumeReview model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRunResumeReview = core.cast.identity<StrategyRunResumeReview>();

/**
 * Cast schema for mapping API responses to the StrategyRunResumeReview application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRunResumeReviewResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'acknowledgment_revision',
      'analysis_revision',
      'review_action_id',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      acknowledgment_revision: raw['acknowledgment_revision'],
      analysis_revision: raw['analysis_revision'],
      review_action_id: raw['review_action_id'],
    };
  },
  ['acknowledgment_revision', 'analysis_revision', 'review_action_id'],
);

/**
 * Cast schema for mapping the StrategyRunResumeReview application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRunResumeReviewRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      acknowledgment_revision: raw['acknowledgment_revision'],
      analysis_revision: raw['analysis_revision'],
      review_action_id: raw['review_action_id'],
    };
  },
  ['acknowledgment_revision', 'analysis_revision', 'review_action_id'],
);
