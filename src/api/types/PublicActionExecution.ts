import * as core from '../../core';
import {
  PublicActionExecutionStatusEnum,
  publicActionExecutionStatusEnum,
} from './PublicActionExecutionStatusEnum';
import {
  PublicActionSkipControls,
  publicActionSkipControls,
  publicActionSkipControlsRequest,
  publicActionSkipControlsResponse,
} from './PublicActionSkipControls';

/**
 * Expose the canonical masked result and controls for an action execution.
 */
export interface PublicActionExecution {
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Completed Strategy run for completion actions; null for manual runs. */
  strategy_run?: string | null;
  /** Original execution replayed by this independent manual action. */
  rerun_of?: string | null;
  /** Stable completion-action identity within the run; empty for manual executions. */
  step_key?: string;
  /** Zero-based execution order within the frozen completion chain. */
  step_index?: number;
  /** * `pending` - Pending
   * `awaiting_review` - Awaiting review
   * `processing` - Processing
   * `retry_scheduled` - Retry scheduled
   * `blocked` - Blocked
   * `credit_held` - Credit limit reached
   * `succeeded` - Succeeded
   * `skipped` - Skipped
   * `exhausted` - Exhausted
   * `cancelled` - Cancelled */
  status: PublicActionExecutionStatusEnum;
  /** When organization suspension paused this manual request. The organization may explicitly resume it after reinstatement. */
  suspension_paused_at?: string | null;
  /** Number of provider execution attempts already made. */
  attempt_count?: number;
  /** Earliest time a pending retry may execute. */
  next_attempt_at?: string | null;
  /** When the action reached any terminal state. */
  completed_at?: string | null;
  /** Stored result data returned by the completed action. */
  result_payload?: unknown;
  /** Stable non-secret code for the latest execution error. */
  error_code?: string;
  /** Show whether the action can be skipped and which version to review. */
  skip_controls: PublicActionSkipControls;
  /** Expose actual replay dependencies for accurate operator guidance. */
  rerun_uses_analysis?: boolean;
  /** Apply the original workflow's stop to its independent rerun surfaces. */
  workflow_actions_cancelled?: boolean;
}

/**
 * Cast schema for the PublicActionExecution model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicActionExecution = core.cast.identity<PublicActionExecution>();

/**
 * Cast schema for mapping API responses to the PublicActionExecution application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicActionExecutionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'strategy_run',
      'rerun_of',
      'step_key',
      'step_index',
      'status',
      'suspension_paused_at',
      'attempt_count',
      'next_attempt_at',
      'completed_at',
      'result_payload',
      'error_code',
      'skip_controls',
      'rerun_uses_analysis',
      'workflow_actions_cancelled',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      strategy_run: raw['strategy_run'],
      rerun_of: raw['rerun_of'],
      step_key: raw['step_key'],
      step_index: raw['step_index'],
      status: raw['status'],
      suspension_paused_at: raw['suspension_paused_at'],
      attempt_count: raw['attempt_count'],
      next_attempt_at: raw['next_attempt_at'],
      completed_at: raw['completed_at'],
      result_payload: raw['result_payload'],
      error_code: raw['error_code'],
      skip_controls:
        raw['skip_controls'] == null
          ? raw['skip_controls']
          : publicActionSkipControlsResponse.parse(raw['skip_controls']),
      rerun_uses_analysis: raw['rerun_uses_analysis'],
      workflow_actions_cancelled: raw['workflow_actions_cancelled'],
    };
  },
  ['status', 'skip_controls'],
);

/**
 * Cast schema for mapping the PublicActionExecution application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicActionExecutionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      strategy_run: raw['strategy_run'],
      rerun_of: raw['rerun_of'],
      step_key: raw['step_key'],
      step_index: raw['step_index'],
      status: raw['status'],
      suspension_paused_at: raw['suspension_paused_at'],
      attempt_count: raw['attempt_count'],
      next_attempt_at: raw['next_attempt_at'],
      completed_at: raw['completed_at'],
      result_payload: raw['result_payload'],
      error_code: raw['error_code'],
      skip_controls:
        raw['skip_controls'] == null
          ? raw['skip_controls']
          : publicActionSkipControlsRequest.parse(raw['skip_controls']),
      rerun_uses_analysis: raw['rerun_uses_analysis'],
      workflow_actions_cancelled: raw['workflow_actions_cancelled'],
    };
  },
  ['status', 'skip_controls'],
);
