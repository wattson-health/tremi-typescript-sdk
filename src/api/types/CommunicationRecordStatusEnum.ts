import * as core from '../../core';

export const CommunicationRecordStatusEnum = {
  Throttled: 'throttled',
  InProgress: 'in_progress',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type CommunicationRecordStatusEnum =
  (typeof CommunicationRecordStatusEnum)[keyof typeof CommunicationRecordStatusEnum];

export const communicationRecordStatusEnum = core.cast.identity<CommunicationRecordStatusEnum>();
