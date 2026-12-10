import * as core from '../../core';
import {
  StrategyDraftConfigSchema,
  strategyDraftConfigSchema,
  strategyDraftConfigSchemaRequest,
  strategyDraftConfigSchemaResponse,
} from './StrategyDraftConfigSchema';
import {
  StrategyDraftSetupSchema,
  strategyDraftSetupSchema,
  strategyDraftSetupSchemaRequest,
  strategyDraftSetupSchemaResponse,
} from './StrategyDraftSetupSchema';
import {
  RecipeSetupIssue,
  recipeSetupIssue,
  recipeSetupIssueRequest,
  recipeSetupIssueResponse,
} from './RecipeSetupIssue';

/**
 * A normal workflow config and scalar recipe provenance, without writes.
 */
export interface RecipePrepared {
  /** UUID of the recipe used to prepare or create this automation. */
  recipe_id: string;
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Version number of the selected configuration, component, or recipe. */
  version: number;
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description: string;
  /** A complete authoring definition with explicit pending resource references. */
  config: StrategyDraftConfigSchema;
  /** Setup resources and bindings that still need to be reviewed for this draft. */
  draft_setup?: StrategyDraftSetupSchema | null;
  /** Preparation findings that identify missing or incompatible setup resources. */
  setup_issues?: RecipeSetupIssue[];
}

/**
 * Cast schema for the RecipePrepared model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipePrepared = core.cast.identity<RecipePrepared>();

/**
 * Cast schema for mapping API responses to the RecipePrepared application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipePreparedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'recipe_id',
      'key',
      'version',
      'name',
      'description',
      'config',
      'draft_setup',
      'setup_issues',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      recipe_id: raw['recipe_id'],
      key: raw['key'],
      version: raw['version'],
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
      setup_issues: Array.isArray(raw['setup_issues'])
        ? (raw['setup_issues'] as any[]).map((v: any) =>
            v == null ? v : recipeSetupIssueResponse.parse(v),
          )
        : (raw['setup_issues'] as any),
    };
  },
  ['recipe_id', 'key', 'version', 'name', 'description', 'config'],
);

/**
 * Cast schema for mapping the RecipePrepared application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipePreparedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      recipe_id: raw['recipe_id'],
      key: raw['key'],
      version: raw['version'],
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
      setup_issues: Array.isArray(raw['setup_issues'])
        ? (raw['setup_issues'] as any[]).map((v: any) =>
            v == null ? v : recipeSetupIssueRequest.parse(v),
          )
        : (raw['setup_issues'] as any),
    };
  },
  ['recipe_id', 'key', 'version', 'name', 'description', 'config'],
);
