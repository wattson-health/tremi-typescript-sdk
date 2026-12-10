import * as core from '../../core';

export const RequiredDispatchChannelsAnyOfEnum = {
  Call: 'call',
  Chat: 'chat',
  Message: 'message',
  Email: 'email',
} as const;

export type RequiredDispatchChannelsAnyOfEnum =
  (typeof RequiredDispatchChannelsAnyOfEnum)[keyof typeof RequiredDispatchChannelsAnyOfEnum];

export const requiredDispatchChannelsAnyOfEnum =
  core.cast.identity<RequiredDispatchChannelsAnyOfEnum>();
