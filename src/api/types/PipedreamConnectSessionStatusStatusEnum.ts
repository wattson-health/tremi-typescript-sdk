import * as core from '../../core';

export const PipedreamConnectSessionStatusStatusEnum = {
  Pending: 'pending',
  Connected: 'connected',
} as const;

export type PipedreamConnectSessionStatusStatusEnum =
  (typeof PipedreamConnectSessionStatusStatusEnum)[keyof typeof PipedreamConnectSessionStatusStatusEnum];

export const pipedreamConnectSessionStatusStatusEnum =
  core.cast.identity<PipedreamConnectSessionStatusStatusEnum>();
