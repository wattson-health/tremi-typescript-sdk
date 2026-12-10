import * as core from '../../core';
import {
  StrategyTemplateActionValueSourceSchemaBindingsValue,
  strategyTemplateActionValueSourceSchemaBindingsValue,
  strategyTemplateActionValueSourceSchemaBindingsValueRequest,
  strategyTemplateActionValueSourceSchemaBindingsValueResponse,
} from './StrategyTemplateActionValueSourceSchemaBindingsValue';

/**
 * Interpolate prose with workflow inputs and explicitly selected information.

Fields:
  template: Text containing ``{{input_key}}`` or ``{{information.alias}}``.
  bindings: Field-local aliases for typed workflow information. Binding values
    are resolved once, so their content never becomes another template.
 */
export interface StrategyTemplateActionValueSourceSchema {
  /** Text or JSON template expanded using the configured value bindings. */
  template: string;
  /** Field-local aliases for typed workflow information. Binding values are resolved once, so their content never becomes another template. */
  bindings?: Record<string, StrategyTemplateActionValueSourceSchemaBindingsValue>;
}

/**
 * Cast schema for the StrategyTemplateActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyTemplateActionValueSourceSchema =
  core.cast.identity<StrategyTemplateActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyTemplateActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyTemplateActionValueSourceSchemaResponse = core.cast.object(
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
  ['template'],
);

/**
 * Cast schema for mapping the StrategyTemplateActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyTemplateActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { template: raw['template'], bindings: raw['bindings'] };
  },
  ['template'],
);
