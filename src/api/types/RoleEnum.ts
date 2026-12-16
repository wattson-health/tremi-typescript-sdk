import * as core from '../../core';

export const RoleEnum = {
  Agent: 'agent',
  User: 'user',
} as const;

export type RoleEnum = (typeof RoleEnum)[keyof typeof RoleEnum];

export const roleEnum = core.cast.identity<RoleEnum>();
