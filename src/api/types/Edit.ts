import * as core from '../../core';

export const Edit = {
  Add: 'add',
} as const;

export type Edit = (typeof Edit)[keyof typeof Edit];

export const edit = core.cast.identity<Edit>();
