import * as core from '../../core';

export const DiscoverRecordsOperationCaseTriggerEnum = {
  Explicit: 'explicit',
} as const;

export type DiscoverRecordsOperationCaseTriggerEnum =
  (typeof DiscoverRecordsOperationCaseTriggerEnum)[keyof typeof DiscoverRecordsOperationCaseTriggerEnum];

export const discoverRecordsOperationCaseTriggerEnum =
  core.cast.identity<DiscoverRecordsOperationCaseTriggerEnum>();
