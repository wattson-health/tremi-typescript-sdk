import * as core from '../../core';

export const StrategyCancellationConditionSchemaModeEnum = {
  CancelOnReceipt: 'cancel_on_receipt',
  PauseUntilReplacement: 'pause_until_replacement',
} as const;

export type StrategyCancellationConditionSchemaModeEnum =
  (typeof StrategyCancellationConditionSchemaModeEnum)[keyof typeof StrategyCancellationConditionSchemaModeEnum];

export const strategyCancellationConditionSchemaModeEnum =
  core.cast.identity<StrategyCancellationConditionSchemaModeEnum>();
