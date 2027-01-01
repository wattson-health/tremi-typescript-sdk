import * as core from '../../core';

export const UseEnum = {
  Initial: 'initial',
  Deliberate: 'deliberate',
  Alternative: 'alternative',
  Review: 'review',
} as const;

export type UseEnum = (typeof UseEnum)[keyof typeof UseEnum];

export const useEnum = core.cast.identity<UseEnum>();
