import * as core from '../../core';

export const ValueTypeEnum = {
  String: 'string',
  Number: 'number',
  Boolean: 'boolean',
  Json: 'json',
} as const;

export type ValueTypeEnum = (typeof ValueTypeEnum)[keyof typeof ValueTypeEnum];

export const valueTypeEnum = core.cast.identity<ValueTypeEnum>();
