import * as core from '../../core';
import { TemplateValueSourceType, templateValueSourceType } from './TemplateValueSourceType';

/**
 * Use one approved native template.
 */
export interface TemplateValueSource {
  /** Use a reusable text template. */
  type: 'template';
  /** Template text with approved placeholders. */
  template: string;
}

export namespace TemplateValueSource {
  export type Type = TemplateValueSourceType;
  export const Type = TemplateValueSourceType;
}

/**
 * Cast schema for the TemplateValueSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const templateValueSource = core.cast.identity<TemplateValueSource>();

/**
 * Cast schema for mapping API responses to the TemplateValueSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const templateValueSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'template']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, type: raw['type'], template: raw['template'] };
  },
  ['type', 'template'],
);

/**
 * Cast schema for mapping the TemplateValueSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const templateValueSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { type: raw['type'], template: raw['template'] };
  },
  ['type', 'template'],
);
