import * as core from '../../core';

export const Kind0FbEnum = {
  Action: 'action',
  Event: 'event',
} as const;

export type Kind0FbEnum = (typeof Kind0FbEnum)[keyof typeof Kind0FbEnum];

export const kind0FbEnum = core.cast.identity<Kind0FbEnum>();
