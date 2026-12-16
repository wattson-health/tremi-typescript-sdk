import * as core from '../../core';

export const ConversationProviderTypeEnum = {
  Retell: 'retell',
} as const;

export type ConversationProviderTypeEnum =
  (typeof ConversationProviderTypeEnum)[keyof typeof ConversationProviderTypeEnum];

export const conversationProviderTypeEnum = core.cast.identity<ConversationProviderTypeEnum>();
