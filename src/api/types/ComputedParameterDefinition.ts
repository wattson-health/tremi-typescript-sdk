import * as core from '../../core';
import {
  ComputedParameterDefinitionTypeEnum,
  computedParameterDefinitionTypeEnum,
} from './ComputedParameterDefinitionTypeEnum';

/**
 * One JSONata expression and its reviewer-editable output contract.

Keys identify outputs across action references. Output schemas constrain
values without fetching external schema resources. Null is allowed unless
the optional JSON Schema excludes it.
 */
export interface ComputedParameterDefinition {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** User-facing label for this field or resource. */
  display_name?: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  type?: ComputedParameterDefinitionTypeEnum;
  /** Formula that computes the output from the configured input sources. */
  expression: string;
  /** Description of the data shape produced by the provider component. */
  output_schema?: Record<string, unknown> | null;
}

/**
 * Cast schema for the ComputedParameterDefinition model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const computedParameterDefinition = core.cast.identity<ComputedParameterDefinition>();

/**
 * Cast schema for mapping API responses to the ComputedParameterDefinition application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const computedParameterDefinitionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'display_name',
      'description',
      'type',
      'expression',
      'output_schema',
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
      display_name: raw['display_name'],
      description: raw['description'],
      type: raw['type'],
      expression: raw['expression'],
      output_schema: raw['output_schema'],
    };
  },
  ['key', 'expression'],
);

/**
 * Cast schema for mapping the ComputedParameterDefinition application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const computedParameterDefinitionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      display_name: raw['display_name'],
      description: raw['description'],
      type: raw['type'],
      expression: raw['expression'],
      output_schema: raw['output_schema'],
    };
  },
  ['key', 'expression'],
);
