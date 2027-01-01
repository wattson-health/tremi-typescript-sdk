import * as core from '../../core';

export const EmailStepChannel = {
  Email: 'email',
} as const;

export type EmailStepChannel = (typeof EmailStepChannel)[keyof typeof EmailStepChannel];

export const emailStepChannel = core.cast.identity<EmailStepChannel>();
