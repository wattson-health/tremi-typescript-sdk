import * as core from '../../core';

export const ProviderEnum = {
  Autotask: 'autotask',
  Http: 'http',
  Pipedream: 'pipedream',
  Retell: 'retell',
  Sendgrid: 'sendgrid',
  Twilio: 'twilio',
} as const;

export type ProviderEnum = (typeof ProviderEnum)[keyof typeof ProviderEnum];

export const providerEnum = core.cast.identity<ProviderEnum>();
