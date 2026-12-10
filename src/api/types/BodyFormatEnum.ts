import * as core from '../../core';

export const BodyFormatEnum = {
  None: 'none',
  Json: 'json',
  Form: 'form',
  Text: 'text',
} as const;

export type BodyFormatEnum = (typeof BodyFormatEnum)[keyof typeof BodyFormatEnum];

export const bodyFormatEnum = core.cast.identity<BodyFormatEnum>();
