export interface RecipeSlotOptionsRequest {
  /** Stable key of the automation recipe. Obtain it from the recipes list. */
  recipe_key: string;
  /** Version number of the selected configuration, component, or recipe. */
  version: number;
  /** Definition of the configurable input, connection or resource choice. */
  slot: string;
  /** Map from slot names or local aliases to the chosen resource IDs or value sources. */
  bindings?: Record<string, string>;
}
