import * as core from '../../core';

export const StrategyLiteralActionValueSourceSchemaType = {
  Literal: 'literal',
} as const;

export type StrategyLiteralActionValueSourceSchemaType =
  (typeof StrategyLiteralActionValueSourceSchemaType)[keyof typeof StrategyLiteralActionValueSourceSchemaType];

export const strategyLiteralActionValueSourceSchemaType =
  core.cast.identity<StrategyLiteralActionValueSourceSchemaType>();
