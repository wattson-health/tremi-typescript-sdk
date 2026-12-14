import * as core from '../../core';

export const ScopeEnum = {
  Read: 'read',
  ReadRun: 'read_run',
  ReadRunCreate: 'read_run_create',
} as const;

export type ScopeEnum = (typeof ScopeEnum)[keyof typeof ScopeEnum];

export const scopeEnum = core.cast.identity<ScopeEnum>();
