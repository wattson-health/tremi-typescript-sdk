import * as core from '../../core';

export const ComputedParameterDefinitionTypeEnum = {
  String: 'string',
  Number: 'number',
  Boolean: 'boolean',
  Array: 'array',
  Object: 'object',
  Json: 'json',
} as const;

export type ComputedParameterDefinitionTypeEnum =
  (typeof ComputedParameterDefinitionTypeEnum)[keyof typeof ComputedParameterDefinitionTypeEnum];

export const computedParameterDefinitionTypeEnum =
  core.cast.identity<ComputedParameterDefinitionTypeEnum>();
