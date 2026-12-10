import * as core from '../../../../core';

export const ConnectionsListRequestOrderingItem = {
  CreatedAt: '-created_at',
  Name: '-name',
  Provider: '-provider',
  Status: '-status',
  UpdatedAt: '-updated_at',
  CreatedAt_1: 'created_at',
  Name_1: 'name',
  Provider_1: 'provider',
  Status_1: 'status',
  UpdatedAt_1: 'updated_at',
} as const;

export type ConnectionsListRequestOrderingItem =
  (typeof ConnectionsListRequestOrderingItem)[keyof typeof ConnectionsListRequestOrderingItem];

export const connectionsListRequestOrderingItem =
  core.cast.identity<ConnectionsListRequestOrderingItem>();
