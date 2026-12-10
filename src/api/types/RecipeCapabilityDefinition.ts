import * as core from '../../core';
import {
  RecipePropertyPolicy,
  recipePropertyPolicy,
  recipePropertyPolicyRequest,
  recipePropertyPolicyResponse,
} from './RecipePropertyPolicy';

/**
 * Credential-free instructions for creating one reusable action or event.
 */
export interface RecipeCapabilityDefinition {
  /** Display name used to identify the selected resource to a person. */
  name: string;
  /** Human-readable explanation displayed with this resource in the catalog or dashboard. */
  description?: string;
  /** Stable app identifier returned by the provider's app catalog. */
  app_key: string;
  /** Name of the app that supplies this action or trigger. */
  app_name?: string;
  /** Provider's stable identifier for the action or trigger component. */
  component_key: string;
  /** Display name of the provider component offered to the user. */
  component_name?: string;
  /** Exact version of the provider action or trigger definition. */
  component_version: string;
  /** Policy for each provider property used by this portable recipe component. */
  properties?: Record<string, RecipePropertyPolicy>;
}

/**
 * Cast schema for the RecipeCapabilityDefinition model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeCapabilityDefinition = core.cast.identity<RecipeCapabilityDefinition>();

/**
 * Cast schema for mapping API responses to the RecipeCapabilityDefinition application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeCapabilityDefinitionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'name',
      'description',
      'app_key',
      'app_name',
      'component_key',
      'component_name',
      'component_version',
      'properties',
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
      app_key: raw['app_key'],
      app_name: raw['app_name'],
      component_key: raw['component_key'],
      component_name: raw['component_name'],
      component_version: raw['component_version'],
      properties:
        raw['properties'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['properties'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : recipePropertyPolicyResponse.parse(v),
                ],
              ),
            )
          : (raw['properties'] as any),
    };
  },
  ['name', 'app_key', 'component_key', 'component_version'],
);

/**
 * Cast schema for mapping the RecipeCapabilityDefinition application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeCapabilityDefinitionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      description: raw['description'],
      app_key: raw['app_key'],
      app_name: raw['app_name'],
      component_key: raw['component_key'],
      component_name: raw['component_name'],
      component_version: raw['component_version'],
      properties:
        raw['properties'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['properties'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : recipePropertyPolicyRequest.parse(v),
                ],
              ),
            )
          : (raw['properties'] as any),
    };
  },
  ['name', 'app_key', 'component_key', 'component_version'],
);
