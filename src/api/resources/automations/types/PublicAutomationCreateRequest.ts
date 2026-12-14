import * as core from '../../../../core';
import {
  StrategyDraftConfigSchema,
  strategyDraftConfigSchema,
  strategyDraftConfigSchemaRequest,
  strategyDraftConfigSchemaResponse,
} from '../../../types/StrategyDraftConfigSchema';
import {
  StrategyDraftSetupSchema,
  strategyDraftSetupSchema,
  strategyDraftSetupSchemaRequest,
  strategyDraftSetupSchemaResponse,
} from '../../../types/StrategyDraftSetupSchema';
import {
  RecipeSource,
  recipeSource,
  recipeSourceRequest,
  recipeSourceResponse,
} from '../../../types/RecipeSource';

/**
 * Describe the authored fields accepted when creating an automation draft.
 */
export interface PublicAutomationCreateRequest {
  /** Organization-visible name for this Strategy blueprint. */
  name: string;
  /** Optional explanation of the objective and intended use. */
  description?: string;
  /** A complete authoring definition with explicit pending resource references. */
  config: StrategyDraftConfigSchema;
  /** Setup resources and bindings that still need to be reviewed for this draft. */
  draft_setup?: StrategyDraftSetupSchema | null;
  /** Identify an already prepared recipe when saving a local edited workflow. */
  recipe_source?: RecipeSource;
  /** Caller-generated UUID used to retry creation of the same draft without creating duplicates. */
  creation_key?: string;
}

/**
 * Cast schema for the PublicAutomationCreateRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationCreateRequest = core.cast.identity<PublicAutomationCreateRequest>();

/**
 * Cast schema for mapping API responses to the PublicAutomationCreateRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationCreateRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'name',
      'description',
      'config',
      'draft_setup',
      'recipe_source',
      'creation_key',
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
      config:
        raw['config'] == null
          ? raw['config']
          : strategyDraftConfigSchemaResponse.parse(raw['config']),
      draft_setup:
        raw['draft_setup'] == null
          ? raw['draft_setup']
          : strategyDraftSetupSchemaResponse.parse(raw['draft_setup']),
      recipe_source:
        raw['recipe_source'] == null
          ? raw['recipe_source']
          : recipeSourceResponse.parse(raw['recipe_source']),
      creation_key: raw['creation_key'],
    };
  },
  ['name', 'config'],
);

/**
 * Cast schema for mapping the PublicAutomationCreateRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationCreateRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      description: raw['description'],
      config:
        raw['config'] == null
          ? raw['config']
          : strategyDraftConfigSchemaRequest.parse(raw['config']),
      draft_setup:
        raw['draft_setup'] == null
          ? raw['draft_setup']
          : strategyDraftSetupSchemaRequest.parse(raw['draft_setup']),
      recipe_source:
        raw['recipe_source'] == null
          ? raw['recipe_source']
          : recipeSourceRequest.parse(raw['recipe_source']),
      creation_key: raw['creation_key'],
    };
  },
  ['name', 'config'],
);
