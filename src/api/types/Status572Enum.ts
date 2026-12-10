import * as core from '../../core';

export const Status572Enum = {
  Pending: 'pending',
  Active: 'active',
  Completed: 'completed',
  Unsatisfied: 'unsatisfied',
  Cancelling: 'cancelling',
  Cancelled: 'cancelled',
  Failed: 'failed',
  Expired: 'expired',
} as const;

export type Status572Enum = (typeof Status572Enum)[keyof typeof Status572Enum];

export const status572Enum = core.cast.identity<Status572Enum>();
