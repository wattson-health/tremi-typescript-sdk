import * as core from '../../core';

export const PublicConfiguredCapabilityStatusEnum = {
  Draft: 'draft',
  Active: 'active',
  Disabled: 'disabled',
  Archived: 'archived',
} as const;

export type PublicConfiguredCapabilityStatusEnum =
  (typeof PublicConfiguredCapabilityStatusEnum)[keyof typeof PublicConfiguredCapabilityStatusEnum];

export const publicConfiguredCapabilityStatusEnum =
  core.cast.identity<PublicConfiguredCapabilityStatusEnum>();
