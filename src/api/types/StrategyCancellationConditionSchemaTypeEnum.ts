import * as core from '../../core';

export const StrategyCancellationConditionSchemaTypeEnum = {
  AnyInbound: 'any_inbound',
  InboundCall: 'inbound_call',
  InboundChat: 'inbound_chat',
} as const;

export type StrategyCancellationConditionSchemaTypeEnum =
  (typeof StrategyCancellationConditionSchemaTypeEnum)[keyof typeof StrategyCancellationConditionSchemaTypeEnum];

export const strategyCancellationConditionSchemaTypeEnum =
  core.cast.identity<StrategyCancellationConditionSchemaTypeEnum>();
