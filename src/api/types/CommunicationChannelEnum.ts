import * as core from '../../core';

export const CommunicationChannelEnum = {
  Call: 'call',
  Chat: 'chat',
  Message: 'message',
  Email: 'email',
} as const;

export type CommunicationChannelEnum =
  (typeof CommunicationChannelEnum)[keyof typeof CommunicationChannelEnum];

export const communicationChannelEnum = core.cast.identity<CommunicationChannelEnum>();
