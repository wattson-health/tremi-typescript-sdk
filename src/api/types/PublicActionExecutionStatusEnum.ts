import * as core from '../../core';

export const PublicActionExecutionStatusEnum = {
  Pending: 'pending',
  AwaitingReview: 'awaiting_review',
  Processing: 'processing',
  RetryScheduled: 'retry_scheduled',
  Blocked: 'blocked',
  CreditHeld: 'credit_held',
  Succeeded: 'succeeded',
  Skipped: 'skipped',
  Exhausted: 'exhausted',
  Cancelled: 'cancelled',
} as const;

export type PublicActionExecutionStatusEnum =
  (typeof PublicActionExecutionStatusEnum)[keyof typeof PublicActionExecutionStatusEnum];

export const publicActionExecutionStatusEnum =
  core.cast.identity<PublicActionExecutionStatusEnum>();
