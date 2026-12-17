import * as core from '../../core';

export const Status815Enum = {
  Draft: 'draft',
  Active: 'active',
  Disabled: 'disabled',
  Archived: 'archived',
} as const;

export type Status815Enum = (typeof Status815Enum)[keyof typeof Status815Enum];

export const status815Enum = core.cast.identity<Status815Enum>();
