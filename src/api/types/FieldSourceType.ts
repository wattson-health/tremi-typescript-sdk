import * as core from '../../core';

export const FieldSourceType = {
  Field: 'field',
} as const;

export type FieldSourceType = (typeof FieldSourceType)[keyof typeof FieldSourceType];

export const fieldSourceType = core.cast.identity<FieldSourceType>();
