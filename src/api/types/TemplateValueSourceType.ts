import * as core from '../../core';

export const TemplateValueSourceType = {
  Template: 'template',
} as const;

export type TemplateValueSourceType =
  (typeof TemplateValueSourceType)[keyof typeof TemplateValueSourceType];

export const templateValueSourceType = core.cast.identity<TemplateValueSourceType>();
