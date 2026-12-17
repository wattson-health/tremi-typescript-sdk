import * as core from '../../../../core';

export const AutomationsListRequestOrderingItem = {
  CreatedAt: '-created_at',
  UpdatedAt: '-updated_at',
  CreatedAt_1: 'created_at',
  UpdatedAt_1: 'updated_at',
} as const;

export type AutomationsListRequestOrderingItem =
  (typeof AutomationsListRequestOrderingItem)[keyof typeof AutomationsListRequestOrderingItem];

export const automationsListRequestOrderingItem =
  core.cast.identity<AutomationsListRequestOrderingItem>();
