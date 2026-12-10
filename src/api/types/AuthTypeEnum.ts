import * as core from '../../core';

export const AuthTypeEnum = {
  Oauth: 'oauth',
  Keys: 'keys',
} as const;

export type AuthTypeEnum = (typeof AuthTypeEnum)[keyof typeof AuthTypeEnum];

export const authTypeEnum = core.cast.identity<AuthTypeEnum>();
