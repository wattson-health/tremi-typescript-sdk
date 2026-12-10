import * as core from '../../../../core';

export const RunsListRequestStatusItem = {
  Active: 'active',
  Cancelled: 'cancelled',
  Cancelling: 'cancelling',
  Completed: 'completed',
  Expired: 'expired',
  Failed: 'failed',
  Pending: 'pending',
  Unsatisfied: 'unsatisfied',
} as const;

export type RunsListRequestStatusItem =
  (typeof RunsListRequestStatusItem)[keyof typeof RunsListRequestStatusItem];

export const runsListRequestStatusItem = core.cast.identity<RunsListRequestStatusItem>();
