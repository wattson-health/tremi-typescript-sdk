import * as core from '../../core';

export const DirectionEnum = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type DirectionEnum = (typeof DirectionEnum)[keyof typeof DirectionEnum];

export const directionEnum = core.cast.identity<DirectionEnum>();
