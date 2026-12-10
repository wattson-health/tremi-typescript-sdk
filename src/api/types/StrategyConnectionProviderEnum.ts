import * as core from '../../core';

export const StrategyConnectionProviderEnum = {
  Autotask: 'autotask',
  Http: 'http',
  Pipedream: 'pipedream',
  Retell: 'retell',
  Sendgrid: 'sendgrid',
  Twilio: 'twilio',
} as const;

export type StrategyConnectionProviderEnum =
  (typeof StrategyConnectionProviderEnum)[keyof typeof StrategyConnectionProviderEnum];

export const strategyConnectionProviderEnum = core.cast.identity<StrategyConnectionProviderEnum>();
