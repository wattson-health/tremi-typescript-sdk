import * as core from '../../core';

export const Type394Enum = {
  String: 'string',
  Number: 'number',
  Boolean: 'boolean',
  Json: 'json',
} as const;

export type Type394Enum = (typeof Type394Enum)[keyof typeof Type394Enum];

export const type394Enum = core.cast.identity<Type394Enum>();
