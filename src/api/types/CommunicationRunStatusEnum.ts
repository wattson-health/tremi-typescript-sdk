import * as core from '../../core';

export const CommunicationRunStatusEnum = {
  Pending: 'pending',
  InProgress: 'in_progress',
  Paused: 'paused',
  Cancelling: 'cancelling',
  Cancelled: 'cancelled',
  Completed: 'completed',
} as const;

export type CommunicationRunStatusEnum =
  (typeof CommunicationRunStatusEnum)[keyof typeof CommunicationRunStatusEnum];

export const communicationRunStatusEnum = core.cast.identity<CommunicationRunStatusEnum>();
