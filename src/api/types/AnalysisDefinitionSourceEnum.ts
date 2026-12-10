import * as core from '../../core';

export const AnalysisDefinitionSourceEnum = {
  Analysis: 'analysis',
  WorkflowInput: 'workflow_input',
  StepVariable: 'step_variable',
  Manual: 'manual',
} as const;

export type AnalysisDefinitionSourceEnum =
  (typeof AnalysisDefinitionSourceEnum)[keyof typeof AnalysisDefinitionSourceEnum];

export const analysisDefinitionSourceEnum = core.cast.identity<AnalysisDefinitionSourceEnum>();
