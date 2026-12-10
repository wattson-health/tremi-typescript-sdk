import * as core from '../../core';

export const PublicRunDispatchStatusEnum = {
  Scheduled: 'scheduled',
  Queued: 'queued',
  InProgress: 'in_progress',
  Paused: 'paused',
  Completed: 'completed',
  Failed: 'failed',
  Cancelled: 'cancelled',
  Skipped: 'skipped',
} as const;

export type PublicRunDispatchStatusEnum =
  (typeof PublicRunDispatchStatusEnum)[keyof typeof PublicRunDispatchStatusEnum];

export const publicRunDispatchStatusEnum = core.cast.identity<PublicRunDispatchStatusEnum>();
