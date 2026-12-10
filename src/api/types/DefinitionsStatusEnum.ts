import * as core from '../../core';

export const DefinitionsStatusEnum = {
  Pending: 'pending',
  Ready: 'ready',
  Unavailable: 'unavailable',
} as const;

export type DefinitionsStatusEnum =
  (typeof DefinitionsStatusEnum)[keyof typeof DefinitionsStatusEnum];

export const definitionsStatusEnum = core.cast.identity<DefinitionsStatusEnum>();
