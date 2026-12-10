import * as core from '../../core';

export const Status082Enum = {
  Draft: 'draft',
  Activating: 'activating',
  Enabled: 'enabled',
  ActivationFailed: 'activation_failed',
  Archived: 'archived',
} as const;

export type Status082Enum = (typeof Status082Enum)[keyof typeof Status082Enum];

export const status082Enum = core.cast.identity<Status082Enum>();
