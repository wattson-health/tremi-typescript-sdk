import * as core from '../../core';

export const StrategyRunMetadataSourceSchemaType = {
  RunMetadata: 'run_metadata',
} as const;

export type StrategyRunMetadataSourceSchemaType =
  (typeof StrategyRunMetadataSourceSchemaType)[keyof typeof StrategyRunMetadataSourceSchemaType];

export const strategyRunMetadataSourceSchemaType =
  core.cast.identity<StrategyRunMetadataSourceSchemaType>();
