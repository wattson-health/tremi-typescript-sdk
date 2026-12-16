import * as core from '../../core';

export const CommunicationDeliveryStatusEnum = {
  Failed: 'failed',
  Completed: 'completed',
} as const;

export type CommunicationDeliveryStatusEnum =
  (typeof CommunicationDeliveryStatusEnum)[keyof typeof CommunicationDeliveryStatusEnum];

export const communicationDeliveryStatusEnum =
  core.cast.identity<CommunicationDeliveryStatusEnum>();
