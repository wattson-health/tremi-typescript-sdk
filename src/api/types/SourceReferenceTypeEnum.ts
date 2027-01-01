import * as core from '../../core';

export const SourceReferenceTypeEnum = {
  Field: 'field',
  Fact: 'fact',
} as const;

export type SourceReferenceTypeEnum =
  (typeof SourceReferenceTypeEnum)[keyof typeof SourceReferenceTypeEnum];

export const sourceReferenceTypeEnum = core.cast.identity<SourceReferenceTypeEnum>();
