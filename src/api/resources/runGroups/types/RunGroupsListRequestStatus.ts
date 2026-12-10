import * as core from '../../../../core';

export const RunGroupsListRequestStatus = {
  Cancelled: 'cancelled',
  Cancelling: 'cancelling',
  Completed: 'completed',
  InProgress: 'in_progress',
  Paused: 'paused',
  Pending: 'pending',
} as const;

export type RunGroupsListRequestStatus =
  (typeof RunGroupsListRequestStatus)[keyof typeof RunGroupsListRequestStatus];

export const runGroupsListRequestStatus = core.cast.identity<RunGroupsListRequestStatus>();
