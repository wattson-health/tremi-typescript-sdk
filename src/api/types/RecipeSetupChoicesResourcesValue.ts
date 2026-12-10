import * as core from '../../core';
import {
  ExistingResourceChoice as _ExistingResourceChoice,
  existingResourceChoice,
  existingResourceChoiceRequest,
  existingResourceChoiceResponse,
} from './ExistingResourceChoice';
import {
  CreateResourceChoice as _CreateResourceChoice,
  createResourceChoice,
  createResourceChoiceRequest,
  createResourceChoiceResponse,
} from './CreateResourceChoice';
import {
  LaterResourceChoice as _LaterResourceChoice,
  laterResourceChoice,
  laterResourceChoiceRequest,
  laterResourceChoiceResponse,
} from './LaterResourceChoice';

/**
 * Cast schema for the RecipeSetupChoicesResourcesValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const recipeSetupChoicesResourcesValue =
  core.cast.identity<RecipeSetupChoicesResourcesValue>();

/**
 * Use the recipe slot as the key and either select an existing resource ID or describe a resource to create.
 */
export type RecipeSetupChoicesResourcesValue =
  | RecipeSetupChoicesResourcesValue.Existing
  | RecipeSetupChoicesResourcesValue.Create
  | RecipeSetupChoicesResourcesValue.Later;

export namespace RecipeSetupChoicesResourcesValue {
  export interface Existing extends _ExistingResourceChoice {
    mode: 'existing';
  }
  export interface Create extends _CreateResourceChoice {
    mode: 'create';
  }
  export interface Later extends _LaterResourceChoice {
    mode: 'later';
  }
}

export const recipeSetupChoicesResourcesValueResponse =
  core.cast.identity<RecipeSetupChoicesResourcesValue>();

export const recipeSetupChoicesResourcesValueRequest =
  core.cast.identity<RecipeSetupChoicesResourcesValue>();
