import * as core from '../../core';
import {
  StrategyAnalysisResult,
  strategyAnalysisResult,
  strategyAnalysisResultRequest,
  strategyAnalysisResultResponse,
} from './StrategyAnalysisResult';
import {
  StrategyMergedAnalysisResult,
  strategyMergedAnalysisResult,
  strategyMergedAnalysisResultRequest,
  strategyMergedAnalysisResultResponse,
} from './StrategyMergedAnalysisResult';
import {
  StrategyComputedResult,
  strategyComputedResult,
  strategyComputedResultRequest,
  strategyComputedResultResponse,
} from './StrategyComputedResult';

/**
 * Revision token and edit eligibility accompany the displayed observations.
 */
export interface StrategyAnalysisReview {
  /** Revision of the visible analysis. Send the current revision with a correction to avoid overwriting later changes. */
  analysis_revision: number;
  /** Revision of the run's review acknowledgment. Send the value from the current analysis to protect against stale edits and actions. */
  acknowledgment_revision: number;
  /** Whether this caller can make a correction at the displayed revision. */
  can_edit: boolean;
  /** Whether merging keeps an earlier nonempty value when a later observation is empty. */
  merge_preserve_nonempty?: boolean;
  /** Conversation-specific observations, including the current corrected value of each field. */
  results: StrategyAnalysisResult[];
  /** Result combining eligible conversation observations for the current run. */
  merged?: StrategyMergedAnalysisResult | null;
  /** Current values calculated from accepted inputs or captured analysis. */
  computed?: StrategyComputedResult | null;
}

/**
 * Cast schema for the StrategyAnalysisReview model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisReview = core.cast.identity<StrategyAnalysisReview>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisReview application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisReviewResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'analysis_revision',
      'acknowledgment_revision',
      'can_edit',
      'merge_preserve_nonempty',
      'results',
      'merged',
      'computed',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      analysis_revision: raw['analysis_revision'],
      acknowledgment_revision: raw['acknowledgment_revision'],
      can_edit: raw['can_edit'],
      merge_preserve_nonempty: raw['merge_preserve_nonempty'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyAnalysisResultResponse.parse(v),
          )
        : (raw['results'] as any),
      merged:
        raw['merged'] == null
          ? raw['merged']
          : strategyMergedAnalysisResultResponse.parse(raw['merged']),
      computed:
        raw['computed'] == null
          ? raw['computed']
          : strategyComputedResultResponse.parse(raw['computed']),
    };
  },
  ['analysis_revision', 'acknowledgment_revision', 'can_edit', 'results'],
);

/**
 * Cast schema for mapping the StrategyAnalysisReview application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisReviewRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      analysis_revision: raw['analysis_revision'],
      acknowledgment_revision: raw['acknowledgment_revision'],
      can_edit: raw['can_edit'],
      merge_preserve_nonempty: raw['merge_preserve_nonempty'],
      results: Array.isArray(raw['results'])
        ? (raw['results'] as any[]).map((v: any) =>
            v == null ? v : strategyAnalysisResultRequest.parse(v),
          )
        : (raw['results'] as any),
      merged:
        raw['merged'] == null
          ? raw['merged']
          : strategyMergedAnalysisResultRequest.parse(raw['merged']),
      computed:
        raw['computed'] == null
          ? raw['computed']
          : strategyComputedResultRequest.parse(raw['computed']),
    };
  },
  ['analysis_revision', 'acknowledgment_revision', 'can_edit', 'results'],
);
