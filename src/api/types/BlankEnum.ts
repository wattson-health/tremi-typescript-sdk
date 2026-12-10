import * as core from '../../core';

export const BlankEnum = {
  Empty: '',
} as const;

export type BlankEnum = (typeof BlankEnum)[keyof typeof BlankEnum];

export const blankEnum = core.cast.identity<BlankEnum>();
