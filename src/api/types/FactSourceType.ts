import * as core from '../../core';

export const FactSourceType = {
  Fact: 'fact',
} as const;

export type FactSourceType = (typeof FactSourceType)[keyof typeof FactSourceType];

export const factSourceType = core.cast.identity<FactSourceType>();
