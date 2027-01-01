import * as core from '../../core';

export const UnresolvedSlotStateEnum = {
  Preserved: 'preserved',
  Unmatched: 'unmatched',
  Ambiguous: 'ambiguous',
  Invalid: 'invalid',
  Missing: 'missing',
  Unavailable: 'unavailable',
} as const;

export type UnresolvedSlotStateEnum =
  (typeof UnresolvedSlotStateEnum)[keyof typeof UnresolvedSlotStateEnum];

export const unresolvedSlotStateEnum = core.cast.identity<UnresolvedSlotStateEnum>();
