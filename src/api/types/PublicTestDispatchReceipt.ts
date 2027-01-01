import * as core from '../../core';
import { Status572Enum, status572Enum } from './Status572Enum';

/**
 * Accepted test work, with the original step order and current run status.
 */
export interface PublicTestDispatchReceipt {
  /** Run ID for inspecting the test's progress and attempts. */
  id?: string;
  /** UUID of the automation that owns this resource or configuration. */
  automation_id?: string;
  /** Always true for a test dispatch. */
  is_test?: boolean;
  /** * `pending` - Pending
   * `active` - Active
   * `completed` - Completed
   * `unsatisfied` - Unsatisfied
   * `cancelling` - Cancelling
   * `cancelled` - Cancelled
   * `failed` - Failed
   * `expired` - Expired */
  status: Status572Enum;
  /** Stable key of the communication accepted for this test. */
  pursuit_step_key?: string;
  /** One-based position of the item in the owning sequence. */
  order?: number;
  /** Transport used for the communication, such as voice, AI text, SMS or email. */
  channel?: string;
}

/**
 * Cast schema for the PublicTestDispatchReceipt model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicTestDispatchReceipt = core.cast.identity<PublicTestDispatchReceipt>();

/**
 * Cast schema for mapping API responses to the PublicTestDispatchReceipt application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicTestDispatchReceiptResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'automation_id',
      'is_test',
      'status',
      'pursuit_step_key',
      'order',
      'channel',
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
      automation_id: raw['automation_id'],
      is_test: raw['is_test'],
      status: raw['status'],
      pursuit_step_key: raw['pursuit_step_key'],
      order: raw['order'],
      channel: raw['channel'],
    };
  },
  ['status'],
);

/**
 * Cast schema for mapping the PublicTestDispatchReceipt application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicTestDispatchReceiptRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      automation_id: raw['automation_id'],
      is_test: raw['is_test'],
      status: raw['status'],
      pursuit_step_key: raw['pursuit_step_key'],
      order: raw['order'],
      channel: raw['channel'],
    };
  },
  ['status'],
);
