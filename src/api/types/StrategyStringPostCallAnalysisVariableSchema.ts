import * as core from '../../core';

/**
 * Extract a free-form string from a managed Retell call.
 */
export interface StrategyStringPostCallAnalysisVariableSchema {
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description: string;
  /** Whether the user must supply this input or property to finish setup or execution. */
  required?: boolean;
  /** Instruction applied when the field's configured condition matches. */
  conditional_prompt?: string | null;
  /** Representative values that illustrate the field's expected input. */
  examples?: string[];
}

/**
 * Cast schema for the StrategyStringPostCallAnalysisVariableSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyStringPostCallAnalysisVariableSchema =
  core.cast.identity<StrategyStringPostCallAnalysisVariableSchema>();

/**
 * Cast schema for mapping API responses to the StrategyStringPostCallAnalysisVariableSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyStringPostCallAnalysisVariableSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'name',
      'description',
      'required',
      'conditional_prompt',
      'examples',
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
      description: raw['description'],
      required: raw['required'],
      conditional_prompt: raw['conditional_prompt'],
      examples: raw['examples'],
    };
  },
  ['name', 'description'],
);

/**
 * Cast schema for mapping the StrategyStringPostCallAnalysisVariableSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyStringPostCallAnalysisVariableSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      description: raw['description'],
      required: raw['required'],
      conditional_prompt: raw['conditional_prompt'],
      examples: raw['examples'],
    };
  },
  ['name', 'description'],
);
