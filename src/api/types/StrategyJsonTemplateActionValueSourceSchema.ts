import * as core from '../../core';
import {
  StrategyJsonTemplateActionValueSourceSchemaBindingsValue,
  strategyJsonTemplateActionValueSourceSchemaBindingsValue,
  strategyJsonTemplateActionValueSourceSchemaBindingsValueRequest,
  strategyJsonTemplateActionValueSourceSchemaBindingsValueResponse,
} from './StrategyJsonTemplateActionValueSourceSchemaBindingsValue';

/**
 * Build JSON with typed whole-value tokens and interpolated string leaves.

A sole token retains its source's JSON type, including null and collections.
Object keys and mixed text render as strings; substituted values are never
interpreted as templates. Bindings use the same scoped information picker.
 */
export interface StrategyJsonTemplateActionValueSourceSchema {
  template?: unknown;
  /** Field-local aliases for typed workflow information. Binding values are resolved once, so their content never becomes another template. */
  bindings?: Record<string, StrategyJsonTemplateActionValueSourceSchemaBindingsValue>;
}

/**
 * Cast schema for the StrategyJsonTemplateActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyJsonTemplateActionValueSourceSchema =
  core.cast.identity<StrategyJsonTemplateActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyJsonTemplateActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyJsonTemplateActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['template', 'bindings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, template: raw['template'], bindings: raw['bindings'] };
  },
  [],
);

/**
 * Cast schema for mapping the StrategyJsonTemplateActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyJsonTemplateActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { template: raw['template'], bindings: raw['bindings'] };
  },
  [],
);
