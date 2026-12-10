import * as core from '../../../../core';
import { Status082Enum, status082Enum } from '../../../types/Status082Enum';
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
 * Create a scoped draft using the same canonical configuration as the builder.
 */
export interface PublicAutomationCreate {
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Organization-visible name for this Strategy blueprint. */
  name: string;
  /** Optional explanation of the objective and intended use. */
  description?: string;
  /** * `draft` - Draft
   * `activating` - Activating
   * `enabled` - Enabled
   * `activation_failed` - Activation failed
   * `archived` - Archived */
  status: Status082Enum;
  /** Monotonic executable-config version managed by StrategyManager. */
  version?: number;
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
 * Cast schema for the PublicAutomationCreate model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationCreate = core.cast.identity<PublicAutomationCreate>();

/**
 * Cast schema for mapping API responses to the PublicAutomationCreate application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationCreateResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'description',
      'status',
      'version',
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
      id: raw['id'],
      name: raw['name'],
      description: raw['description'],
      status: raw['status'],
      version: raw['version'],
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
  ['name', 'status', 'config'],
);

/**
 * Cast schema for mapping the PublicAutomationCreate application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationCreateRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      description: raw['description'],
      status: raw['status'],
      version: raw['version'],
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
  ['name', 'status', 'config'],
);
