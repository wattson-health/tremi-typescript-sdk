import * as core from '../../core';
import { FormatVersionEnum, formatVersionEnum } from './FormatVersionEnum';
import { RecipeSlot, recipeSlot, recipeSlotRequest, recipeSlotResponse } from './RecipeSlot';
import { AudienceEnum, audienceEnum } from './AudienceEnum';
import {
  RecipeConnectionRequirement,
  recipeConnectionRequirement,
  recipeConnectionRequirementRequest,
  recipeConnectionRequirementResponse,
} from './RecipeConnectionRequirement';
import {
  RecipeInputField,
  recipeInputField,
  recipeInputFieldRequest,
  recipeInputFieldResponse,
} from './RecipeInputField';

/**
 * A portable document; local audience IDs and publication state are excluded.
 */
export interface StrategyRecipeSchema {
  format_version?: FormatVersionEnum;
  /** UUID of the recipe used to prepare or create this automation. */
  recipe_id: string;
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Provider catalog category used to classify or filter apps. */
  category?: string;
  /** Automation definition describing inputs, communications, completion behavior and actions. */
  config: Record<string, unknown>;
  /** Labels associated with the selected app, recipe, or agent release. */
  tags?: string[];
  /** Named resource choices required to prepare this recipe in an organization. */
  slots?: RecipeSlot[];
  audience?: AudienceEnum;
  /** Provider accounts that must be connected before the recipe can be used. */
  required_connections?: RecipeConnectionRequirement[];
  /** Definitions of editable input values available before saving the resource. */
  input_fields?: RecipeInputField[];
}

/**
 * Cast schema for the StrategyRecipeSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRecipeSchema = core.cast.identity<StrategyRecipeSchema>();

/**
 * Cast schema for mapping API responses to the StrategyRecipeSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRecipeSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'format_version',
      'recipe_id',
      'key',
      'name',
      'description',
      'category',
      'config',
      'tags',
      'slots',
      'audience',
      'required_connections',
      'input_fields',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      format_version: raw['format_version'],
      recipe_id: raw['recipe_id'],
      key: raw['key'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      config: raw['config'],
      tags: raw['tags'],
      slots: Array.isArray(raw['slots'])
        ? (raw['slots'] as any[]).map((v: any) => (v == null ? v : recipeSlotResponse.parse(v)))
        : (raw['slots'] as any),
      audience: raw['audience'],
      required_connections: Array.isArray(raw['required_connections'])
        ? (raw['required_connections'] as any[]).map((v: any) =>
            v == null ? v : recipeConnectionRequirementResponse.parse(v),
          )
        : (raw['required_connections'] as any),
      input_fields: Array.isArray(raw['input_fields'])
        ? (raw['input_fields'] as any[]).map((v: any) =>
            v == null ? v : recipeInputFieldResponse.parse(v),
          )
        : (raw['input_fields'] as any),
    };
  },
  ['recipe_id', 'key', 'name', 'config'],
);

/**
 * Cast schema for mapping the StrategyRecipeSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRecipeSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      format_version: raw['format_version'],
      recipe_id: raw['recipe_id'],
      key: raw['key'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      config: raw['config'],
      tags: raw['tags'],
      slots: Array.isArray(raw['slots'])
        ? (raw['slots'] as any[]).map((v: any) => (v == null ? v : recipeSlotRequest.parse(v)))
        : (raw['slots'] as any),
      audience: raw['audience'],
      required_connections: Array.isArray(raw['required_connections'])
        ? (raw['required_connections'] as any[]).map((v: any) =>
            v == null ? v : recipeConnectionRequirementRequest.parse(v),
          )
        : (raw['required_connections'] as any),
      input_fields: Array.isArray(raw['input_fields'])
        ? (raw['input_fields'] as any[]).map((v: any) =>
            v == null ? v : recipeInputFieldRequest.parse(v),
          )
        : (raw['input_fields'] as any),
    };
  },
  ['recipe_id', 'key', 'name', 'config'],
);
