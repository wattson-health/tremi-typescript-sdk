import * as core from '../../core';

export const StrategyAnalysisResultChannelEnum = {
  Call: 'call',
  Chat: 'chat',
} as const;

export type StrategyAnalysisResultChannelEnum =
  (typeof StrategyAnalysisResultChannelEnum)[keyof typeof StrategyAnalysisResultChannelEnum];

export const strategyAnalysisResultChannelEnum =
  core.cast.identity<StrategyAnalysisResultChannelEnum>();
