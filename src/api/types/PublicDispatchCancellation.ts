import * as core from '../../core';
import { Status670Enum, status670Enum } from './Status670Enum';

/**
 * Identify the cancelled persisted dispatch and its current status.
 */
export interface PublicDispatchCancellation {
  /** ID of the selected communication. */
  dispatch_id: string;
  /** * `scheduled` - Scheduled
   * `queued` - Queued
   * `in_progress` - In Progress
   * `paused` - Paused
   * `completed` - Completed
   * `failed` - Failed
   * `cancelled` - Cancelled
   * `skipped` - Skipped */
  status: Status670Enum;
}

/**
 * Cast schema for the PublicDispatchCancellation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicDispatchCancellation = core.cast.identity<PublicDispatchCancellation>();

/**
 * Cast schema for mapping API responses to the PublicDispatchCancellation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicDispatchCancellationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['dispatch_id', 'status']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, dispatch_id: raw['dispatch_id'], status: raw['status'] };
  },
  ['dispatch_id', 'status'],
);

/**
 * Cast schema for mapping the PublicDispatchCancellation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicDispatchCancellationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { dispatch_id: raw['dispatch_id'], status: raw['status'] };
  },
  ['dispatch_id', 'status'],
);
