import * as core from '../../core';

export const AudienceEnum = {
  All: 'all',
  Selected: 'selected',
} as const;

export type AudienceEnum = (typeof AudienceEnum)[keyof typeof AudienceEnum];

export const audienceEnum = core.cast.identity<AudienceEnum>();
