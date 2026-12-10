import * as core from '../../../../core';

export const ConfiguredCapabilitiesListRequestKindItem = {
  Action: 'action',
  Event: 'event',
} as const;

export type ConfiguredCapabilitiesListRequestKindItem =
  (typeof ConfiguredCapabilitiesListRequestKindItem)[keyof typeof ConfiguredCapabilitiesListRequestKindItem];

export const configuredCapabilitiesListRequestKindItem =
  core.cast.identity<ConfiguredCapabilitiesListRequestKindItem>();
