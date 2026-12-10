import { RecipeSetupChoices, recipeSetupChoices } from '../../../../types/RecipeSetupChoices';

export interface StrategyRecipePrepare {
  /** Stable key of the automation recipe. Obtain it from the recipes list. */
  recipe_key: string;
  /** Version number of the selected configuration, component, or recipe. */
  version: number;
  /** Map from slot names or local aliases to the chosen resource IDs or value sources. */
  bindings?: Record<string, string>;
  /** Optional setup answers accepted by recipe preparation and explicit copy. */
  setup?: RecipeSetupChoices;
}
