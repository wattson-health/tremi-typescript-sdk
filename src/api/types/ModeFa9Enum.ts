import * as core from '../../core';

export const ModeFa9Enum = {
  Ask: 'ask',
  Default: 'default',
} as const;

export type ModeFa9Enum = (typeof ModeFa9Enum)[keyof typeof ModeFa9Enum];

export const modeFa9Enum = core.cast.identity<ModeFa9Enum>();
