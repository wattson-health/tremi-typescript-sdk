import * as core from '../../core';
import { PopulationActionEnum, populationActionEnum } from './PopulationActionEnum';

/**
 * Distinguish a deliberate fill from a reviewed suggestion.
 */
export interface PopulationIntent {
  /** * `fill` - fill
   * `suggest` - suggest */
  population_action?: PopulationActionEnum;
  /** Use authorized confirmed relationships, defaulting to true. */
  reuse_confirmed?: boolean;
}

/**
 * Cast schema for the PopulationIntent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationIntent = core.cast.identity<PopulationIntent>();

/**
 * Cast schema for mapping API responses to the PopulationIntent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationIntentResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['population_action', 'reuse_confirmed']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    population_action: raw['population_action'],
    reuse_confirmed: raw['reuse_confirmed'],
  };
}, []);

/**
 * Cast schema for mapping the PopulationIntent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationIntentRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { population_action: raw['population_action'], reuse_confirmed: raw['reuse_confirmed'] };
}, []);
