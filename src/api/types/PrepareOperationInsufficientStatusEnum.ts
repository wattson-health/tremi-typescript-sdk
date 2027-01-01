import * as core from '../../core';

export const PrepareOperationInsufficientStatusEnum = {
  Insufficient: 'insufficient',
} as const;

export type PrepareOperationInsufficientStatusEnum =
  (typeof PrepareOperationInsufficientStatusEnum)[keyof typeof PrepareOperationInsufficientStatusEnum];

export const prepareOperationInsufficientStatusEnum =
  core.cast.identity<PrepareOperationInsufficientStatusEnum>();
