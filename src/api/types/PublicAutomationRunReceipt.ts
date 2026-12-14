import * as core from '../../core';
import { Status572Enum, status572Enum } from './Status572Enum';

/**
 * Return run identity, status, and the current outreach schedule.
 */
export interface PublicAutomationRunReceipt {
  /** UUID of the accepted run. Retrieve it by this ID or find it in the run list. */
  id?: string;
  /** Metadata supplied when starting this run, including on an exact retry. Run list and detail return the current metadata. */
  metadata?: Record<string, unknown>;
  /** UUID of the automation that owns this resource or configuration. */
  automation_id?: string;
  /** Numbered, published automation configuration to execute or inspect. */
  automation_version?: number;
  /** * `pending` - Pending
   * `active` - Active
   * `completed` - Completed
   * `unsatisfied` - Unsatisfied
   * `cancelling` - Cancelling
   * `cancelled` - Cancelled
   * `failed` - Failed
   * `expired` - Expired */
  status: Status572Enum;
  /** Caller-requested start time, before adjustments for configured hours. */
  scheduled_at?: string | null;
  /** First-outreach time after applying the automation's scheduling policies. */
  effective_scheduled_at?: string | null;
  /** Time execution actually began, when work has started. */
  started_at?: string | null;
}

/**
 * Cast schema for the PublicAutomationRunReceipt model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationRunReceipt = core.cast.identity<PublicAutomationRunReceipt>();

/**
 * Cast schema for mapping API responses to the PublicAutomationRunReceipt application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationRunReceiptResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'metadata',
      'automation_id',
      'automation_version',
      'status',
      'scheduled_at',
      'effective_scheduled_at',
      'started_at',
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
      metadata: raw['metadata'],
      automation_id: raw['automation_id'],
      automation_version: raw['automation_version'],
      status: raw['status'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
      started_at: raw['started_at'],
    };
  },
  ['status'],
);

/**
 * Cast schema for mapping the PublicAutomationRunReceipt application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationRunReceiptRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      metadata: raw['metadata'],
      automation_id: raw['automation_id'],
      automation_version: raw['automation_version'],
      status: raw['status'],
      scheduled_at: raw['scheduled_at'],
      effective_scheduled_at: raw['effective_scheduled_at'],
      started_at: raw['started_at'],
    };
  },
  ['status'],
);
