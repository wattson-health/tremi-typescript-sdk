import * as core from '../../../../core';

export const ConfiguredCapabilitiesListRequestOrderingItem = {
  CreatedAt: '-created_at',
  Kind: '-kind',
  Name: '-name',
  Status: '-status',
  UpdatedAt: '-updated_at',
  CreatedAt_1: 'created_at',
  Kind_1: 'kind',
  Name_1: 'name',
  Status_1: 'status',
  UpdatedAt_1: 'updated_at',
} as const;

export type ConfiguredCapabilitiesListRequestOrderingItem =
  (typeof ConfiguredCapabilitiesListRequestOrderingItem)[keyof typeof ConfiguredCapabilitiesListRequestOrderingItem];

export const configuredCapabilitiesListRequestOrderingItem =
  core.cast.identity<ConfiguredCapabilitiesListRequestOrderingItem>();
