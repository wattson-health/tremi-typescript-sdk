import * as core from '../../core';

export const PublicConnectionStatusEnum = {
  Pending: 'pending',
  Active: 'active',
  Error: 'error',
  Disabled: 'disabled',
  Archived: 'archived',
} as const;

export type PublicConnectionStatusEnum =
  (typeof PublicConnectionStatusEnum)[keyof typeof PublicConnectionStatusEnum];

export const publicConnectionStatusEnum = core.cast.identity<PublicConnectionStatusEnum>();
