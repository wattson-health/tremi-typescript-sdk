import * as core from '../../core';

export const PublicConfiguredCapabilityKindEnum = {
  Event: 'event',
  Action: 'action',
} as const;

export type PublicConfiguredCapabilityKindEnum =
  (typeof PublicConfiguredCapabilityKindEnum)[keyof typeof PublicConfiguredCapabilityKindEnum];

export const publicConfiguredCapabilityKindEnum =
  core.cast.identity<PublicConfiguredCapabilityKindEnum>();
