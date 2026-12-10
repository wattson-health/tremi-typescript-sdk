import * as core from '../../core';

export const PublicConnectionCreateProviderEnum = {
  Autotask: 'autotask',
  Http: 'http',
  Retell: 'retell',
  Sendgrid: 'sendgrid',
  Twilio: 'twilio',
} as const;

export type PublicConnectionCreateProviderEnum =
  (typeof PublicConnectionCreateProviderEnum)[keyof typeof PublicConnectionCreateProviderEnum];

export const publicConnectionCreateProviderEnum =
  core.cast.identity<PublicConnectionCreateProviderEnum>();
