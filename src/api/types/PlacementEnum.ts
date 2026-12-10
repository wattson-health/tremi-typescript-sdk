import * as core from '../../core';

export const PlacementEnum = {
  Header: 'header',
  Query: 'query',
} as const;

export type PlacementEnum = (typeof PlacementEnum)[keyof typeof PlacementEnum];

export const placementEnum = core.cast.identity<PlacementEnum>();
