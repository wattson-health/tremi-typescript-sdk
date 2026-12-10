import * as core from '../../core';

export const KindD4CEnum = {
  Connection: 'connection',
  Event: 'event',
  Action: 'action',
  PhoneNumber: 'phone_number',
  Email: 'email',
  Sender: 'sender',
  Workflow: 'workflow',
  RetellAgent: 'retell_agent',
  RetellVersion: 'retell_version',
  RetellTag: 'retell_tag',
} as const;

export type KindD4CEnum = (typeof KindD4CEnum)[keyof typeof KindD4CEnum];

export const kindD4CEnum = core.cast.identity<KindD4CEnum>();
