import * as core from '../../core';

export const ErrorCodeEnum = {
  ProviderUnavailable: 'provider_unavailable',
} as const;

export type ErrorCodeEnum = (typeof ErrorCodeEnum)[keyof typeof ErrorCodeEnum];

export const errorCodeEnum = core.cast.identity<ErrorCodeEnum>();
