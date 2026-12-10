import * as core from '../../core';

export const Channel1F2Enum = {
  Call: 'call',
  Chat: 'chat',
  Message: 'message',
  Email: 'email',
} as const;

export type Channel1F2Enum = (typeof Channel1F2Enum)[keyof typeof Channel1F2Enum];

export const channel1F2Enum = core.cast.identity<Channel1F2Enum>();
