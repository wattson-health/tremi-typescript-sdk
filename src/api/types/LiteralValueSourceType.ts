import * as core from '../../core';

export const LiteralValueSourceType = {
  Literal: 'literal',
} as const;

export type LiteralValueSourceType =
  (typeof LiteralValueSourceType)[keyof typeof LiteralValueSourceType];

export const literalValueSourceType = core.cast.identity<LiteralValueSourceType>();
