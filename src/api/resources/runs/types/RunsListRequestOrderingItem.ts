import * as core from '../../../../core';

export const RunsListRequestOrderingItem = {
  CreatedAt: '-created_at',
  UpdatedAt: '-updated_at',
  CreatedAt_1: 'created_at',
  UpdatedAt_1: 'updated_at',
} as const;

export type RunsListRequestOrderingItem =
  (typeof RunsListRequestOrderingItem)[keyof typeof RunsListRequestOrderingItem];

export const runsListRequestOrderingItem = core.cast.identity<RunsListRequestOrderingItem>();
