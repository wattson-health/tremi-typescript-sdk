import {
  StrategyDraftConfigSchema,
  strategyDraftConfigSchema,
} from '../../../../types/StrategyDraftConfigSchema';
import {
  StrategyDraftSetupSchema,
  strategyDraftSetupSchema,
} from '../../../../types/StrategyDraftSetupSchema';
import { RecipeSource, recipeSource } from '../../../../types/RecipeSource';

export interface PublicAutomationCreateRequest {
  /** Optional lowercase public registrable domain for the application in use, such as salesforce.com. Omit when the application is unknown. Unsupported values are ignored. The header supplies context without changing access or retry behavior. */
  'X-Tremi-Application'?: string;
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
