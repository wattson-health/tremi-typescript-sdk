import * as core from '../../core';

export const ConfigurationPublicationStatusStatusEnum = {
  Preparing: 'preparing',
  Prepared: 'prepared',
  Published: 'published',
  Superseded: 'superseded',
  Failed: 'failed',
  Cleaned: 'cleaned',
} as const;

export type ConfigurationPublicationStatusStatusEnum =
  (typeof ConfigurationPublicationStatusStatusEnum)[keyof typeof ConfigurationPublicationStatusStatusEnum];

export const configurationPublicationStatusStatusEnum =
  core.cast.identity<ConfigurationPublicationStatusStatusEnum>();
