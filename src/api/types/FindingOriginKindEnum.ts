import * as core from '../../core';

export const FindingOriginKindEnum = {
  Individual: 'individual',
  Merged: 'merged',
  Computed: 'computed',
} as const;

export type FindingOriginKindEnum =
  (typeof FindingOriginKindEnum)[keyof typeof FindingOriginKindEnum];

export const findingOriginKindEnum = core.cast.identity<FindingOriginKindEnum>();
