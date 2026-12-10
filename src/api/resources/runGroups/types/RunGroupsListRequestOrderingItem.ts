import * as core from '../../../../core';

export const RunGroupsListRequestOrderingItem = {
  CreatedAt: '-created_at',
  Name: '-name',
  Status: '-status',
  CreatedAt_1: 'created_at',
  Name_1: 'name',
  Status_1: 'status',
} as const;

export type RunGroupsListRequestOrderingItem =
  (typeof RunGroupsListRequestOrderingItem)[keyof typeof RunGroupsListRequestOrderingItem];

export const runGroupsListRequestOrderingItem =
  core.cast.identity<RunGroupsListRequestOrderingItem>();
