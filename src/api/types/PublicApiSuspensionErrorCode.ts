import * as core from '../../core';

export const PublicApiSuspensionErrorCode = {
  PublicApiSuspended: 'public_api_suspended',
} as const;

export type PublicApiSuspensionErrorCode =
  (typeof PublicApiSuspensionErrorCode)[keyof typeof PublicApiSuspensionErrorCode];

export const publicApiSuspensionErrorCode = core.cast.identity<PublicApiSuspensionErrorCode>();
