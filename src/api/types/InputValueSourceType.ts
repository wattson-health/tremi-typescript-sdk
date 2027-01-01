import * as core from '../../core';

export const InputValueSourceType = {
  RunInput: 'run_input',
} as const;

export type InputValueSourceType = (typeof InputValueSourceType)[keyof typeof InputValueSourceType];

export const inputValueSourceType = core.cast.identity<InputValueSourceType>();
