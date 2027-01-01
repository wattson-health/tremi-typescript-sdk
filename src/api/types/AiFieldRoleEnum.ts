import * as core from '../../core';

export const AiFieldRoleEnum = {
  Source: 'source',
  Destination: 'destination',
} as const;

export type AiFieldRoleEnum = (typeof AiFieldRoleEnum)[keyof typeof AiFieldRoleEnum];

export const aiFieldRoleEnum = core.cast.identity<AiFieldRoleEnum>();
