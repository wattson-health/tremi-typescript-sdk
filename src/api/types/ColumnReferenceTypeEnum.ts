import * as core from '../../core';

export const ColumnReferenceTypeEnum = {
  Column: 'column',
} as const;

export type ColumnReferenceTypeEnum =
  (typeof ColumnReferenceTypeEnum)[keyof typeof ColumnReferenceTypeEnum];

export const columnReferenceTypeEnum = core.cast.identity<ColumnReferenceTypeEnum>();
