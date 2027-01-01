import * as core from '../../core';

export const ActionContentBodyFormat = {
  None: 'none',
  Json: 'json',
  Form: 'form',
  Text: 'text',
} as const;

export type ActionContentBodyFormat =
  (typeof ActionContentBodyFormat)[keyof typeof ActionContentBodyFormat];

export const actionContentBodyFormat = core.cast.identity<ActionContentBodyFormat>();
