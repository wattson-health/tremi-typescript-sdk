import * as core from '../../core';
import {
  PublicAutomationInputTypeEnum,
  publicAutomationInputTypeEnum,
} from './PublicAutomationInputTypeEnum';

/**
 * An unsaved or locally selected input descriptor, distinct from a persisted automation.
 */
export interface FieldDefinition {
  /** Stable input or finding key. */
  key: string;
  /** Visible field label. */
  label: string;
  /** * `string` - string
   * `integer` - integer
   * `number` - number
   * `boolean` - boolean
   * `date` - date
   * `datetime` - datetime
   * `timezone` - timezone
   * `phone_number` - phone_number
   * `email` - email
   * `url` - url
   * `enum` - enum
   * `string_list` - string_list */
  type: PublicAutomationInputTypeEnum;
  /** Guidance for interpreting this field. */
  description?: string;
  /** Permitted values in display order for a choice field. */
  choices?: string[];
}

/**
 * Cast schema for the FieldDefinition model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const fieldDefinition = core.cast.identity<FieldDefinition>();

/**
 * Cast schema for mapping API responses to the FieldDefinition application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const fieldDefinitionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'label', 'type', 'description', 'choices']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      label: raw['label'],
      type: raw['type'],
      description: raw['description'],
      choices: raw['choices'],
    };
  },
  ['key', 'label', 'type'],
);

/**
 * Cast schema for mapping the FieldDefinition application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const fieldDefinitionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      label: raw['label'],
      type: raw['type'],
      description: raw['description'],
      choices: raw['choices'],
    };
  },
  ['key', 'label', 'type'],
);
