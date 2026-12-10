import * as core from '../../core';

export const StrategyInputTypeEnum = {
  String: 'string',
  Integer: 'integer',
  Number: 'number',
  Boolean: 'boolean',
  Date: 'date',
  Datetime: 'datetime',
  Timezone: 'timezone',
  PhoneNumber: 'phone_number',
  Email: 'email',
  Url: 'url',
  Enum: 'enum',
  StringList: 'string_list',
} as const;

export type StrategyInputTypeEnum =
  (typeof StrategyInputTypeEnum)[keyof typeof StrategyInputTypeEnum];

export const strategyInputTypeEnum = core.cast.identity<StrategyInputTypeEnum>();
