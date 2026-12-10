import * as core from '../../core';

export const DraftInboundEntryChannelEnum = {
  Call: 'call',
  Chat: 'chat',
  Message: 'message',
} as const;

export type DraftInboundEntryChannelEnum =
  (typeof DraftInboundEntryChannelEnum)[keyof typeof DraftInboundEntryChannelEnum];

export const draftInboundEntryChannelEnum = core.cast.identity<DraftInboundEntryChannelEnum>();
