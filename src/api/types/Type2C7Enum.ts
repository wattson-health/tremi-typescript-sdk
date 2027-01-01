import * as core from '../../core';

export const Type2C7Enum = {
  String: 'string',
  Enum: 'enum',
  Boolean: 'boolean',
  Number: 'number',
} as const;

export type Type2C7Enum = (typeof Type2C7Enum)[keyof typeof Type2C7Enum];

export const type2C7Enum = core.cast.identity<Type2C7Enum>();
