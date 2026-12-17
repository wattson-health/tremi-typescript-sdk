import * as core from '../../core';

export const ConversationProviderStatusEnum = {
  Registered: 'registered',
  Ongoing: 'ongoing',
  Ended: 'ended',
  Error: 'error',
  NotConnected: 'not_connected',
} as const;

export type ConversationProviderStatusEnum =
  (typeof ConversationProviderStatusEnum)[keyof typeof ConversationProviderStatusEnum];

export const conversationProviderStatusEnum = core.cast.identity<ConversationProviderStatusEnum>();
