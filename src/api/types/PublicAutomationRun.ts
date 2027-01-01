import * as core from '../../core';
import {
  PublicRunRecipient,
  publicRunRecipient,
  publicRunRecipientRequest,
  publicRunRecipientResponse,
} from './PublicRunRecipient';
import { Status572Enum, status572Enum } from './Status572Enum';
import { PursuitStatusEnum, pursuitStatusEnum } from './PursuitStatusEnum';
import {
  StrategyRunAcknowledgmentState,
  strategyRunAcknowledgmentState,
  strategyRunAcknowledgmentStateRequest,
  strategyRunAcknowledgmentStateResponse,
} from './StrategyRunAcknowledgmentState';
import {
  PublicRunReviewControls,
  publicRunReviewControls,
  publicRunReviewControlsRequest,
  publicRunReviewControlsResponse,
} from './PublicRunReviewControls';

/**
 * Expose a stable run outcome and review controls.
 */
export interface PublicAutomationRun {
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Bounded run identification from permitted communication destinations and selected values. */
  recipient: PublicRunRecipient;
  /** UUID of the automation that owns this resource or configuration. */
  automation_id?: string;
  /** Current name of the automation in the run's organization. Null if the automation is unavailable. */
  automation_name?: string | null;
  /** Numbered, published automation configuration to execute or inspect. */
  automation_version?: number;
  /** True for a real delivery test of a single saved communication. */
  is_test?: boolean;
  /** Identifier of the linked run in hosted Tremi. Null when no communication run is linked. */
  communication_run?: string | null;
  /** UUID of the containing batch, or null for a run outside a batch. */
  group_id?: string | null;
  /** Current caller-supplied metadata on this run. Keys map to JSON values. Batch metadata is stored separately on the group. */
  metadata?: Record<string, unknown>;
  /** * `pending` - Pending
   * `active` - Active
   * `completed` - Completed
   * `unsatisfied` - Unsatisfied
   * `cancelling` - Cancelling
   * `cancelled` - Cancelled
   * `failed` - Failed
   * `expired` - Expired */
  status: Status572Enum;
  /** * `pending` - Pending
   * `active` - Active
   * `stopping` - Stopping
   * `stopped` - Stopped
   * `exhausted` - Exhausted
   * `cancelled` - Cancelled
   * `failed` - Failed */
  pursuit_status: PursuitStatusEnum;
  /** Requested first-outreach time, before applying allowed hours. */
  scheduled_at?: string | null;
  /** First-outreach time after applying the frozen hours policy. */
  effective_scheduled_at?: string | null;
  /** Safe final run outcome available to APIs and downstream actions. */
  outcome?: unknown;
  /** Stable non-secret code for an unrecoverable run failure. */
  failure_code?: string;
  /** Time Tremi first saved this record. */
  created_at?: string;
  /** When the run entered active objective pursuit. */
  started_at?: string | null;
  /** When the overall run became completed. */
  completed_at?: string | null;
  /** When cancellation reached its terminal state. */
  cancelled_at?: string | null;
  /** When an unrecoverable run failure occurred. */
  failed_at?: string | null;
  /** When the objective remained unmet past its completion deadline. */
  expired_at?: string | null;
  /** Revision of captured analysis and user corrections. */
  analysis_revision?: number;
  /** Monotonic release revision protecting against stale acknowledgments. */
  acknowledgment_revision?: number;
  /** Safe release eligibility and confirmation required for retrying failed effects. */
  acknowledgment: StrategyRunAcknowledgmentState;
  /** Expose the waiting checkpoint and whether its review can continue. */
  action_controls: PublicRunReviewControls;
}

/**
 * Cast schema for the PublicAutomationRun model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationRun = core.cast.identity<PublicAutomationRun>();

/**
 * Cast schema for mapping API responses to the PublicAutomationRun application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationRunResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'recipient',
      'automation_id',
      'automation_name',
      'automation_version',
      'is_test',
      'communication_run',
      'group_id',
      'metadata',
      'status',
      'pursuit_status',
      'scheduled_at',
      'effective_scheduled_at',
      'outcome',
      'failure_code',
      'created_at',
      'started_at',
      'completed_at',
      'cancelled_at',
      'failed_at',
      'expired_at',
      'analysis_revision',
      'acknowledgment_revision',
      'acknowledgment',
      'action_controls',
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
      recipient:
        raw['recipient'] == null
          ? raw['recipient']
          : publicRunRecipientResponse.parse(raw['recipient']),
      automation_id: raw['automation_id'],
      automation_name: raw['automation_name'],
      automation_version: raw['automation_version'],
      is_test: raw['is_test'],
      communication_run: raw['communication_run'],
      group_id: raw['group_id'],
      metadata: raw['metadata'],
      status: raw['status'],
      pursuit_status: raw['pursuit_status'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
      outcome: raw['outcome'],
      failure_code: raw['failure_code'],
      created_at: raw['created_at'],
      started_at: raw['started_at'],
      completed_at: raw['completed_at'],
      cancelled_at: raw['cancelled_at'],
      failed_at: raw['failed_at'],
      expired_at: raw['expired_at'],
      analysis_revision: raw['analysis_revision'],
      acknowledgment_revision: raw['acknowledgment_revision'],
      acknowledgment:
        raw['acknowledgment'] == null
          ? raw['acknowledgment']
          : strategyRunAcknowledgmentStateResponse.parse(raw['acknowledgment']),
      action_controls:
        raw['action_controls'] == null
          ? raw['action_controls']
          : publicRunReviewControlsResponse.parse(raw['action_controls']),
    };
  },
  ['recipient', 'status', 'pursuit_status', 'acknowledgment', 'action_controls'],
);

/**
 * Cast schema for mapping the PublicAutomationRun application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationRunRequest1 = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      recipient:
        raw['recipient'] == null
          ? raw['recipient']
          : publicRunRecipientRequest.parse(raw['recipient']),
      automation_id: raw['automation_id'],
      automation_name: raw['automation_name'],
      automation_version: raw['automation_version'],
      is_test: raw['is_test'],
      communication_run: raw['communication_run'],
      group_id: raw['group_id'],
      metadata: raw['metadata'],
      status: raw['status'],
      pursuit_status: raw['pursuit_status'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
      outcome: raw['outcome'],
      failure_code: raw['failure_code'],
      created_at: raw['created_at'],
      started_at: raw['started_at'],
      completed_at: raw['completed_at'],
      cancelled_at: raw['cancelled_at'],
      failed_at: raw['failed_at'],
      expired_at: raw['expired_at'],
      analysis_revision: raw['analysis_revision'],
      acknowledgment_revision: raw['acknowledgment_revision'],
      acknowledgment:
        raw['acknowledgment'] == null
          ? raw['acknowledgment']
          : strategyRunAcknowledgmentStateRequest.parse(raw['acknowledgment']),
      action_controls:
        raw['action_controls'] == null
          ? raw['action_controls']
          : publicRunReviewControlsRequest.parse(raw['action_controls']),
    };
  },
  ['recipient', 'status', 'pursuit_status', 'acknowledgment', 'action_controls'],
);
