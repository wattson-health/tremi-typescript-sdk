import * as core from '../../core';
import { ValueTypeEnum, valueTypeEnum } from './ValueTypeEnum';

/**
 * A grouped dependent value with frozen descriptive type guidance.
 */
export interface ActionReplacementField {
  /** Path to the affected configuration field or value inside the relevant document. */
  path: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  /** * `string` - string
   * `number` - number
   * `boolean` - boolean
   * `json` - json */
  value_type: ValueTypeEnum;
  /** Automations that reference this configurable dependency. */
  consumers: string[];
}

/**
 * Cast schema for the ActionReplacementField model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionReplacementField = core.cast.identity<ActionReplacementField>();

/**
 * Cast schema for mapping API responses to the ActionReplacementField application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionReplacementFieldResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['path', 'label', 'value_type', 'consumers']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      path: raw['path'],
      label: raw['label'],
      value_type: raw['value_type'],
      consumers: raw['consumers'],
    };
  },
  ['path', 'label', 'value_type', 'consumers'],
);

/**
 * Cast schema for mapping the ActionReplacementField application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionReplacementFieldRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      path: raw['path'],
      label: raw['label'],
      value_type: raw['value_type'],
      consumers: raw['consumers'],
    };
  },
  ['path', 'label', 'value_type', 'consumers'],
);
