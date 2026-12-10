import * as core from '../../core';

export const NativeConnectionConfigModeEnum = {
  Bearer: 'bearer',
  Basic: 'basic',
  ApiKey: 'api_key',
} as const;

export type NativeConnectionConfigModeEnum =
  (typeof NativeConnectionConfigModeEnum)[keyof typeof NativeConnectionConfigModeEnum];

export const nativeConnectionConfigModeEnum = core.cast.identity<NativeConnectionConfigModeEnum>();
