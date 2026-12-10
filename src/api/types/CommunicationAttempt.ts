import * as core from '../../core';
import {
  CommunicationRecordStatusEnum,
  communicationRecordStatusEnum,
} from './CommunicationRecordStatusEnum';

/**
 * Timing, status and a link to the persisted attempt under any outcome.
 */
export interface CommunicationAttempt {
  /** One-based number of this communication attempt within its dispatch. */
  attempt_number: number;
  /** * `throttled` - Throttled
   * `in_progress` - In Progress
   * `completed` - Completed
   * `failed` - Failed */
  status: CommunicationRecordStatusEnum;
  /** Time Tremi first saved this record. */
  created_at: string;
  /** Time execution actually began, when work has started. */
  started_at: string | null;
  /** Time execution of this attempt ended, when recorded. */
  finished_at: string | null;
  /** UUID of this individual communication attempt. Use it to read the transcript or message content for that attempt. */
  communication_record_id: string;
  /** Point to this attempt even when a later retry exists. */
  communication_record_url?: string;
}

/**
 * Cast schema for the CommunicationAttempt model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationAttempt = core.cast.identity<CommunicationAttempt>();

/**
 * Cast schema for mapping API responses to the CommunicationAttempt application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationAttemptResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'attempt_number',
      'status',
      'created_at',
      'started_at',
      'finished_at',
      'communication_record_id',
      'communication_record_url',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      attempt_number: raw['attempt_number'],
      status: raw['status'],
      created_at: raw['created_at'],
      started_at: raw['started_at'],
      finished_at: raw['finished_at'],
      communication_record_id: raw['communication_record_id'],
      communication_record_url: raw['communication_record_url'],
    };
  },
  [
    'attempt_number',
    'status',
    'created_at',
    'started_at',
    'finished_at',
    'communication_record_id',
  ],
);

/**
 * Cast schema for mapping the CommunicationAttempt application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationAttemptRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      attempt_number: raw['attempt_number'],
      status: raw['status'],
      created_at: raw['created_at'],
      started_at: raw['started_at'],
      finished_at: raw['finished_at'],
      communication_record_id: raw['communication_record_id'],
      communication_record_url: raw['communication_record_url'],
    };
  },
  [
    'attempt_number',
    'status',
    'created_at',
    'started_at',
    'finished_at',
    'communication_record_id',
  ],
);
