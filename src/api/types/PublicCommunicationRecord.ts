import * as core from '../../core';
import {
  CommunicationRecordStatusEnum,
  communicationRecordStatusEnum,
} from './CommunicationRecordStatusEnum';
import { CommunicationChannelEnum, communicationChannelEnum } from './CommunicationChannelEnum';
import { DirectionEnum, directionEnum } from './DirectionEnum';
import {
  CommunicationRecordContent,
  communicationRecordContent,
  communicationRecordContentRequest,
  communicationRecordContentResponse,
} from './CommunicationRecordContent';

/**
 * Return the exact record while exposing only captured communication content.
 */
export interface PublicCommunicationRecord {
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
  /** * `call` - Call
   * `chat` - Chat
   * `message` - Message
   * `email` - Email */
  channel: CommunicationChannelEnum;
  /** * `inbound` - Inbound
   * `outbound` - Outbound */
  direction: DirectionEnum;
  /** Captured content for this individual attempt. Calls and chats include a transcript, messages include the SMS body, and emails include the subject and available text and HTML bodies. Null when no content has been captured. */
  content?: CommunicationRecordContent | null;
}

/**
 * Cast schema for the PublicCommunicationRecord model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicCommunicationRecord = core.cast.identity<PublicCommunicationRecord>();

/**
 * Cast schema for mapping API responses to the PublicCommunicationRecord application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicCommunicationRecordResponse = core.cast.object(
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
      'channel',
      'direction',
      'content',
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
      channel: raw['channel'],
      direction: raw['direction'],
      content: raw['content'],
    };
  },
  [
    'attempt_number',
    'status',
    'created_at',
    'started_at',
    'finished_at',
    'communication_record_id',
    'channel',
    'direction',
  ],
);

/**
 * Cast schema for mapping the PublicCommunicationRecord application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicCommunicationRecordRequest = core.cast.object(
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
      channel: raw['channel'],
      direction: raw['direction'],
      content: raw['content'],
    };
  },
  [
    'attempt_number',
    'status',
    'created_at',
    'started_at',
    'finished_at',
    'communication_record_id',
    'channel',
    'direction',
  ],
);
