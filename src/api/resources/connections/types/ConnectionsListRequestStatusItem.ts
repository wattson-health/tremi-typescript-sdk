import * as core from '../../../../core';

export const ConnectionsListRequestStatusItem = {
  Active: 'active',
  Archived: 'archived',
  Disabled: 'disabled',
  Error: 'error',
  Pending: 'pending',
} as const;

export type ConnectionsListRequestStatusItem =
  (typeof ConnectionsListRequestStatusItem)[keyof typeof ConnectionsListRequestStatusItem];

export const connectionsListRequestStatusItem =
  core.cast.identity<ConnectionsListRequestStatusItem>();
