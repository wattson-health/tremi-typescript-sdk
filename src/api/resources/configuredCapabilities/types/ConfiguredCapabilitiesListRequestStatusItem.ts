import * as core from '../../../../core';

export const ConfiguredCapabilitiesListRequestStatusItem = {
  Active: 'active',
  Archived: 'archived',
  Disabled: 'disabled',
  Draft: 'draft',
} as const;

export type ConfiguredCapabilitiesListRequestStatusItem =
  (typeof ConfiguredCapabilitiesListRequestStatusItem)[keyof typeof ConfiguredCapabilitiesListRequestStatusItem];

export const configuredCapabilitiesListRequestStatusItem =
  core.cast.identity<ConfiguredCapabilitiesListRequestStatusItem>();
