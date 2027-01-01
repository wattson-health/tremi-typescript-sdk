import * as core from '../../core';

export const AiClarificationKindEnum = {
  Clarification: 'clarification',
} as const;

export type AiClarificationKindEnum =
  (typeof AiClarificationKindEnum)[keyof typeof AiClarificationKindEnum];

export const aiClarificationKindEnum = core.cast.identity<AiClarificationKindEnum>();
