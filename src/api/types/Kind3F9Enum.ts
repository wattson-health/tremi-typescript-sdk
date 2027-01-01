import * as core from '../../core';

export const Kind3F9Enum = {
  SendSms: 'send_sms',
  SendEmail: 'send_email',
  FlagForReview: 'flag_for_review',
  RunWorkflow: 'run_workflow',
  Capability: 'capability',
  HttpRequest: 'http_request',
} as const;

export type Kind3F9Enum = (typeof Kind3F9Enum)[keyof typeof Kind3F9Enum];

export const kind3F9Enum = core.cast.identity<Kind3F9Enum>();
