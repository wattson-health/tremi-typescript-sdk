import * as core from '../../core';

export const Provider345Enum = {
  Wattson: 'wattson',
  Autotask: 'autotask',
  Pipedream: 'pipedream',
  Retell: 'retell',
  Sendgrid: 'sendgrid',
  Twilio: 'twilio',
  Http: 'http',
} as const;

export type Provider345Enum = (typeof Provider345Enum)[keyof typeof Provider345Enum];

export const provider345Enum = core.cast.identity<Provider345Enum>();
