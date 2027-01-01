import * as core from '../../core';

export const ExistingEditEditEnum = {
  Refine: 'refine',
  Replace: 'replace',
} as const;

export type ExistingEditEditEnum = (typeof ExistingEditEditEnum)[keyof typeof ExistingEditEditEnum];

export const existingEditEditEnum = core.cast.identity<ExistingEditEditEnum>();
