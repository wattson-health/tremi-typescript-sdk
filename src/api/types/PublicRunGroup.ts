import * as core from '../../core';
import {
  AcceptedStrategyVersionStateEnum,
  acceptedStrategyVersionStateEnum,
} from './AcceptedStrategyVersionStateEnum';
import {
  CommunicationRunStatusEnum,
  communicationRunStatusEnum,
} from './CommunicationRunStatusEnum';

/**
 * Summarize a group and available operations without exposing member identity data.
 */
export interface PublicRunGroup {
  /** UUID of the batch whose members and progress this response describes. */
  id?: string;
  /** Display name used to identify the selected resource to a person. */
  name?: string;
  /** String keys and values attached to the whole batch at submission. Individual runs in the batch can carry their own separate metadata. */
  metadata?: Record<string, string>;
  /** UUID of the automation that owns this resource or configuration. */
  automation_id?: string;
  /** Display name of the automation at the time represented by this response. */
  automation_name?: string;
  /** Published automation version shared by all known members of this batch. Null when the runs used different versions or version evidence is missing. */
  accepted_automation_version?: number | null;
  /** * `known` - known
   * `mixed` - mixed
   * `unknown` - unknown */
  accepted_strategy_version_state: AcceptedStrategyVersionStateEnum;
  /** * `pending` - Pending
   * `in_progress` - In progress
   * `paused` - Paused
   * `cancelling` - Cancelling
   * `cancelled` - Cancelled
   * `completed` - Completed */
  status: CommunicationRunStatusEnum;
  /** Time Tremi first saved this record. */
  created_at?: string;
  /** Time this saved record most recently changed. */
  updated_at?: string;
  /** When cancellation was requested for the group's remaining runs. */
  cancellation_requested_at?: string | null;
  /** Number of accepted runs associated with this group. */
  workflow_count?: number;
  /** Number of group members that currently need review or operational attention. */
  attention_count?: number;
  /** Number of group members that have not started outreach. */
  pending_count?: number;
  /** Number of group members with outreach in progress. */
  in_progress_count?: number;
  /** Number of group members with outreach paused. */
  paused_count?: number;
  /** Number of group members still processing a cancellation request. */
  cancelling_count?: number;
  /** Number of group members that reached the cancelled state. */
  cancelled_count?: number;
  /** Number of group members whose outreach has finished. */
  completed_count?: number;
  /** Whether any eligible work remains to pause. */
  can_pause?: boolean;
  /** Whether there is paused work that the caller can resume. */
  can_resume?: boolean;
  /** Whether any pending work can currently be cancelled. */
  can_cancel?: boolean;
}

/**
 * Cast schema for the PublicRunGroup model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicRunGroup = core.cast.identity<PublicRunGroup>();

/**
 * Cast schema for mapping API responses to the PublicRunGroup application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicRunGroupResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'metadata',
      'automation_id',
      'automation_name',
      'accepted_automation_version',
      'accepted_strategy_version_state',
      'status',
      'created_at',
      'updated_at',
      'cancellation_requested_at',
      'workflow_count',
      'attention_count',
      'pending_count',
      'in_progress_count',
      'paused_count',
      'cancelling_count',
      'cancelled_count',
      'completed_count',
      'can_pause',
      'can_resume',
      'can_cancel',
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
      name: raw['name'],
      metadata: raw['metadata'],
      automation_id: raw['automation_id'],
      automation_name: raw['automation_name'],
      accepted_automation_version: raw['accepted_automation_version'],
      accepted_strategy_version_state: raw['accepted_strategy_version_state'],
      status: raw['status'],
      created_at: raw['created_at'],
      updated_at: raw['updated_at'],
      cancellation_requested_at: raw['cancellation_requested_at'],
      workflow_count: raw['workflow_count'],
      attention_count: raw['attention_count'],
      pending_count: raw['pending_count'],
      in_progress_count: raw['in_progress_count'],
      paused_count: raw['paused_count'],
      cancelling_count: raw['cancelling_count'],
      cancelled_count: raw['cancelled_count'],
      completed_count: raw['completed_count'],
      can_pause: raw['can_pause'],
      can_resume: raw['can_resume'],
      can_cancel: raw['can_cancel'],
    };
  },
  ['accepted_strategy_version_state', 'status'],
);

/**
 * Cast schema for mapping the PublicRunGroup application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicRunGroupRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      metadata: raw['metadata'],
      automation_id: raw['automation_id'],
      automation_name: raw['automation_name'],
      accepted_automation_version: raw['accepted_automation_version'],
      accepted_strategy_version_state: raw['accepted_strategy_version_state'],
      status: raw['status'],
      created_at: raw['created_at'],
      updated_at: raw['updated_at'],
      cancellation_requested_at: raw['cancellation_requested_at'],
      workflow_count: raw['workflow_count'],
      attention_count: raw['attention_count'],
      pending_count: raw['pending_count'],
      in_progress_count: raw['in_progress_count'],
      paused_count: raw['paused_count'],
      cancelling_count: raw['cancelling_count'],
      cancelled_count: raw['cancelled_count'],
      completed_count: raw['completed_count'],
      can_pause: raw['can_pause'],
      can_resume: raw['can_resume'],
      can_cancel: raw['can_cancel'],
    };
  },
  ['accepted_strategy_version_state', 'status'],
);
