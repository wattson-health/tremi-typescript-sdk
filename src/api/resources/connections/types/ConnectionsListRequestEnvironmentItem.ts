import * as core from '../../../../core';

export const ConnectionsListRequestEnvironmentItem = {
  Production: 'production',
  Test: 'test',
} as const;

export type ConnectionsListRequestEnvironmentItem =
  (typeof ConnectionsListRequestEnvironmentItem)[keyof typeof ConnectionsListRequestEnvironmentItem];

export const connectionsListRequestEnvironmentItem =
  core.cast.identity<ConnectionsListRequestEnvironmentItem>();
