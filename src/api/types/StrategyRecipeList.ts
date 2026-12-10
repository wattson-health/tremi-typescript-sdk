import * as core from '../../core';
import {
  StrategyRecipe,
  strategyRecipe,
  strategyRecipeRequest,
  strategyRecipeResponse,
} from './StrategyRecipe';

/**
 * Eligible recipes; counts never include hidden catalog entries.
 */
export interface StrategyRecipeList {
  /** Total number of records matching the current query before pagination. */
  count?: number;
  /** Entries returned on this page or in the current discovery result. */
  results?: StrategyRecipe[];
}

/**
 * Cast schema for the StrategyRecipeList model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRecipeList = core.cast.identity<StrategyRecipeList>();

/**
 * Cast schema for mapping API responses to the StrategyRecipeList application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRecipeListResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['count', 'results']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    count: raw['count'],
    results: Array.isArray(raw['results'])
      ? (raw['results'] as any[]).map((v: any) => (v == null ? v : strategyRecipeResponse.parse(v)))
      : (raw['results'] as any),
  };
}, []);

/**
 * Cast schema for mapping the StrategyRecipeList application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRecipeListRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    count: raw['count'],
    results: Array.isArray(raw['results'])
      ? (raw['results'] as any[]).map((v: any) => (v == null ? v : strategyRecipeRequest.parse(v)))
      : (raw['results'] as any),
  };
}, []);
