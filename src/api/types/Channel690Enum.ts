import * as core from '../../core';

export const Channel690Enum = {
  Call: 'call',
  AiChat: 'ai_chat',
} as const;

export type Channel690Enum = (typeof Channel690Enum)[keyof typeof Channel690Enum];

export const channel690Enum = core.cast.identity<Channel690Enum>();
