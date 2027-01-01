import * as core from '../../core';

export const AnalysisValueSourceType = {
  AnalysisParameter: 'analysis_parameter',
} as const;

export type AnalysisValueSourceType =
  (typeof AnalysisValueSourceType)[keyof typeof AnalysisValueSourceType];

export const analysisValueSourceType = core.cast.identity<AnalysisValueSourceType>();
