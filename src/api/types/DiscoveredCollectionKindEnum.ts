import * as core from '../../core';

export const DiscoveredCollectionKindEnum = {
  Table: 'table',
  List: 'list',
  Cards: 'cards',
  Group: 'group',
} as const;

export type DiscoveredCollectionKindEnum =
  (typeof DiscoveredCollectionKindEnum)[keyof typeof DiscoveredCollectionKindEnum];

export const discoveredCollectionKindEnum = core.cast.identity<DiscoveredCollectionKindEnum>();
