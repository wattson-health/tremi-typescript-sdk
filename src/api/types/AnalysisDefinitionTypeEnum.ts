import * as core from '../../core';

export const AnalysisDefinitionTypeEnum = {
  String: 'string',
  Number: 'number',
  Boolean: 'boolean',
  Enum: 'enum',
  Json: 'json',
  Unknown: 'unknown',
} as const;

export type AnalysisDefinitionTypeEnum =
  (typeof AnalysisDefinitionTypeEnum)[keyof typeof AnalysisDefinitionTypeEnum];

export const analysisDefinitionTypeEnum = core.cast.identity<AnalysisDefinitionTypeEnum>();
