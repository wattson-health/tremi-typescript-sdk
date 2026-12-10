import * as core from '../../core';
import {
  PublicAutomationInputTypeEnum,
  publicAutomationInputTypeEnum,
} from './PublicAutomationInputTypeEnum';

/**
 * Describe one exact field of the selected automation's published input contract.
 */
export interface PublicAutomationInput {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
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
  /** Whether the user must supply this input or property to finish setup or execution. */
  required?: boolean;
  /** Allowed values when the field or input uses a fixed set of options. */
  choices?: string[];
  /** Whether the value is marked for masking in applicable views. */
  sensitive?: boolean;
}

/**
 * Cast schema for the PublicAutomationInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationInput = core.cast.identity<PublicAutomationInput>();

/**
 * Cast schema for mapping API responses to the PublicAutomationInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'label',
      'description',
      'type',
      'required',
      'choices',
      'sensitive',
    ]);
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
      description: raw['description'],
      type: raw['type'],
      required: raw['required'],
      choices: raw['choices'],
      sensitive: raw['sensitive'],
    };
  },
  ['key', 'label', 'type'],
);

/**
 * Cast schema for mapping the PublicAutomationInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      label: raw['label'],
      description: raw['description'],
      type: raw['type'],
      required: raw['required'],
      choices: raw['choices'],
      sensitive: raw['sensitive'],
    };
  },
  ['key', 'label', 'type'],
);
