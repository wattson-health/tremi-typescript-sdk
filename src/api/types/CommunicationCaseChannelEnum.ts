import * as core from '../../core';

export const CommunicationCaseChannelEnum = {
  Call: 'call',
  AiChat: 'ai_chat',
  Email: 'email',
  Sms: 'sms',
} as const;

export type CommunicationCaseChannelEnum =
  (typeof CommunicationCaseChannelEnum)[keyof typeof CommunicationCaseChannelEnum];

export const communicationCaseChannelEnum = core.cast.identity<CommunicationCaseChannelEnum>();
