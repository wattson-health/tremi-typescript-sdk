import * as core from '../../core';

export const CreateResourceChoiceMode = {
  Create: 'create',
} as const;

export type CreateResourceChoiceMode =
  (typeof CreateResourceChoiceMode)[keyof typeof CreateResourceChoiceMode];

export const createResourceChoiceMode = core.cast.identity<CreateResourceChoiceMode>();
