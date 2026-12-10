import * as core from '../../core';
import {
  AnalysisDefinitionTypeEnum,
  analysisDefinitionTypeEnum,
} from './AnalysisDefinitionTypeEnum';
import {
  AnalysisDefinitionSourceEnum,
  analysisDefinitionSourceEnum,
} from './AnalysisDefinitionSourceEnum';

/**
 * Value constraints and ownership, including locally authored JSON fields.
 */
export interface AnalysisDefinition {
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** * `string` - string
   * `number` - number
   * `boolean` - boolean
   * `enum` - enum
   * `json` - json
   * `unknown` - unknown */
  type: AnalysisDefinitionTypeEnum;
  /** * `analysis` - analysis
   * `workflow_input` - workflow_input
   * `step_variable` - step_variable
   * `manual` - manual */
  source?: AnalysisDefinitionSourceEnum;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Whether the user must supply this input or property to finish setup or execution. */
  required?: boolean;
  /** Allowed values when the field or input uses a fixed set of options. */
  choices?: string[];
  /** Representative values that illustrate the field's expected input. */
  examples?: string[];
  /** Instruction applied when the field's configured condition matches. */
  conditional_prompt?: string | null;
}

/**
 * Cast schema for the AnalysisDefinition model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analysisDefinition = core.cast.identity<AnalysisDefinition>();

/**
 * Cast schema for mapping API responses to the AnalysisDefinition application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analysisDefinitionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'name',
      'type',
      'source',
      'description',
      'required',
      'choices',
      'examples',
      'conditional_prompt',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      name: raw['name'],
      type: raw['type'],
      source: raw['source'],
      description: raw['description'],
      required: raw['required'],
      choices: raw['choices'],
      examples: raw['examples'],
      conditional_prompt: raw['conditional_prompt'],
    };
  },
  ['name', 'type'],
);

/**
 * Cast schema for mapping the AnalysisDefinition application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analysisDefinitionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      type: raw['type'],
      source: raw['source'],
      description: raw['description'],
      required: raw['required'],
      choices: raw['choices'],
      examples: raw['examples'],
      conditional_prompt: raw['conditional_prompt'],
    };
  },
  ['name', 'type'],
);
