import * as core from '../../core';

export const Type3F9Enum = {
  Capability: 'capability',
  SendEmail: 'send_email',
  SendSms: 'send_sms',
  RunWorkflow: 'run_workflow',
  FlagForReview: 'flag_for_review',
  HttpRequest: 'http_request',
} as const;

export type Type3F9Enum = (typeof Type3F9Enum)[keyof typeof Type3F9Enum];

export const type3F9Enum = core.cast.identity<Type3F9Enum>();
