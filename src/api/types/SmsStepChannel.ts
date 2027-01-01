import * as core from '../../core';

export const SmsStepChannel = {
  Sms: 'sms',
} as const;

export type SmsStepChannel = (typeof SmsStepChannel)[keyof typeof SmsStepChannel];

export const smsStepChannel = core.cast.identity<SmsStepChannel>();
