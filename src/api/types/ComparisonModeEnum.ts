import * as core from '../../core';

export const ComparisonModeEnum = {
  Exact: 'exact',
  BooleanLike: 'boolean_like',
} as const;

export type ComparisonModeEnum = (typeof ComparisonModeEnum)[keyof typeof ComparisonModeEnum];

export const comparisonModeEnum = core.cast.identity<ComparisonModeEnum>();
