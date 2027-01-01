import * as core from '../../core';

export const ColumnSourceType = {
  Column: 'column',
} as const;

export type ColumnSourceType = (typeof ColumnSourceType)[keyof typeof ColumnSourceType];

export const columnSourceType = core.cast.identity<ColumnSourceType>();
