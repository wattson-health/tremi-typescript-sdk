import * as core from '../../core';

export const Status670Enum = {
  Scheduled: 'scheduled',
  Queued: 'queued',
  InProgress: 'in_progress',
  Paused: 'paused',
  Completed: 'completed',
  Failed: 'failed',
  Cancelled: 'cancelled',
  Skipped: 'skipped',
} as const;

export type Status670Enum = (typeof Status670Enum)[keyof typeof Status670Enum];

export const status670Enum = core.cast.identity<Status670Enum>();
