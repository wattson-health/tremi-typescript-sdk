import * as core from '../../core';

export const EventEnum = {
  CallStarted: 'call_started',
  CallEnded: 'call_ended',
  CallAnalyzed: 'call_analyzed',
  ChatStarted: 'chat_started',
  ChatEnded: 'chat_ended',
  ChatAnalyzed: 'chat_analyzed',
} as const;

export type EventEnum = (typeof EventEnum)[keyof typeof EventEnum];

export const eventEnum = core.cast.identity<EventEnum>();
