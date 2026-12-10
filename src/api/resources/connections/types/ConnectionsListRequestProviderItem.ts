import * as core from '../../../../core';

export const ConnectionsListRequestProviderItem = {
  Autotask: 'autotask',
  Http: 'http',
  Pipedream: 'pipedream',
  Retell: 'retell',
  Sendgrid: 'sendgrid',
  Twilio: 'twilio',
} as const;

export type ConnectionsListRequestProviderItem =
  (typeof ConnectionsListRequestProviderItem)[keyof typeof ConnectionsListRequestProviderItem];

export const connectionsListRequestProviderItem =
  core.cast.identity<ConnectionsListRequestProviderItem>();
