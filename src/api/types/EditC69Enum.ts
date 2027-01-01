import * as core from '../../core';

export const EditC69Enum = {
  Add: 'add',
  Refine: 'refine',
  Replace: 'replace',
} as const;

export type EditC69Enum = (typeof EditC69Enum)[keyof typeof EditC69Enum];

export const editC69Enum = core.cast.identity<EditC69Enum>();
