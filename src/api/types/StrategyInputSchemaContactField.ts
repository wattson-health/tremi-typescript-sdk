import * as core from '../../core';

export const StrategyInputSchemaContactField = {
  FirstName: 'first_name',
  LastName: 'last_name',
  BirthDate: 'birth_date',
} as const;

export type StrategyInputSchemaContactField =
  (typeof StrategyInputSchemaContactField)[keyof typeof StrategyInputSchemaContactField];

export const strategyInputSchemaContactField =
  core.cast.identity<StrategyInputSchemaContactField>();
