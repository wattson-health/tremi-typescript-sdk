import * as core from '../../core';

export const PursuitStatusEnum = {
  Pending: 'pending',
  Active: 'active',
  Stopping: 'stopping',
  Stopped: 'stopped',
  Exhausted: 'exhausted',
  Cancelled: 'cancelled',
  Failed: 'failed',
} as const;

export type PursuitStatusEnum = (typeof PursuitStatusEnum)[keyof typeof PursuitStatusEnum];

export const pursuitStatusEnum = core.cast.identity<PursuitStatusEnum>();
