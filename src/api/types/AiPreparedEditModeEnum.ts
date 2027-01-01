import * as core from '../../core';

export const AiPreparedEditModeEnum = {
  Append: 'append',
  Replace: 'replace',
} as const;

export type AiPreparedEditModeEnum =
  (typeof AiPreparedEditModeEnum)[keyof typeof AiPreparedEditModeEnum];

export const aiPreparedEditModeEnum = core.cast.identity<AiPreparedEditModeEnum>();
