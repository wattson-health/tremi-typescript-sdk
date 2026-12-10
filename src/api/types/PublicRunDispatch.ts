import * as core from '../../core';
import { CommunicationChannelEnum, communicationChannelEnum } from './CommunicationChannelEnum';
import {
  PublicRunDispatchStatusEnum,
  publicRunDispatchStatusEnum,
} from './PublicRunDispatchStatusEnum';
import {
  CommunicationAttempt,
  communicationAttempt,
  communicationAttemptRequest,
  communicationAttemptResponse,
} from './CommunicationAttempt';

/**
 * A persisted dispatch or a scheduled step from the accepted run plan.
 */
export interface PublicRunDispatch {
  /** UUID of the saved outreach dispatch. Null for a scheduled step that has not materialized yet. */
  dispatch_id: string | null;
  /** One-based position of this step in the run’s outreach sequence. */
  order: number;
  /** * `call` - Call
   * `chat` - Chat
   * `message` - Message
   * `email` - Email */
  channel: CommunicationChannelEnum;
  /** When this outreach step is scheduled to run, if a due time has been set. */
  due_at: string | null;
  /** * `scheduled` - Scheduled
   * `queued` - Queued
   * `in_progress` - In Progress
   * `paused` - Paused
   * `completed` - Completed
   * `failed` - Failed
   * `cancelled` - Cancelled
   * `skipped` - Skipped */
  status: PublicRunDispatchStatusEnum;
  /** Recorded communication attempts for this step in attempt-number order. An empty list means the step has no recorded attempts. */
  attempts: CommunicationAttempt[];
}

/**
 * Cast schema for the PublicRunDispatch model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicRunDispatch = core.cast.identity<PublicRunDispatch>();

/**
 * Cast schema for mapping API responses to the PublicRunDispatch application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicRunDispatchResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'dispatch_id',
      'order',
      'channel',
      'due_at',
      'status',
      'attempts',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      dispatch_id: raw['dispatch_id'],
      order: raw['order'],
      channel: raw['channel'],
      due_at: raw['due_at'],
      status: raw['status'],
      attempts: Array.isArray(raw['attempts'])
        ? (raw['attempts'] as any[]).map((v: any) =>
            v == null ? v : communicationAttemptResponse.parse(v),
          )
        : (raw['attempts'] as any),
    };
  },
  ['dispatch_id', 'order', 'channel', 'due_at', 'status', 'attempts'],
);

/**
 * Cast schema for mapping the PublicRunDispatch application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicRunDispatchRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      dispatch_id: raw['dispatch_id'],
      order: raw['order'],
      channel: raw['channel'],
      due_at: raw['due_at'],
      status: raw['status'],
      attempts: Array.isArray(raw['attempts'])
        ? (raw['attempts'] as any[]).map((v: any) =>
            v == null ? v : communicationAttemptRequest.parse(v),
          )
        : (raw['attempts'] as any),
    };
  },
  ['dispatch_id', 'order', 'channel', 'due_at', 'status', 'attempts'],
);
