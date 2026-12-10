import * as core from '../../core';
import {
  CreateResourceChoice,
  createResourceChoice,
  createResourceChoiceRequest,
  createResourceChoiceResponse,
} from './CreateResourceChoice';

/**
 * Pause setup while retaining typed creation answers for resumption.
 */
export interface LaterResourceChoice {
  /** Whether preparation still needs to create a selected resource. */
  pending_create?: CreateResourceChoice | null;
}

/**
 * Cast schema for the LaterResourceChoice model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const laterResourceChoice = core.cast.identity<LaterResourceChoice>();

/**
 * Cast schema for mapping API responses to the LaterResourceChoice application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const laterResourceChoiceResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['pending_create']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    pending_create:
      raw['pending_create'] == null
        ? raw['pending_create']
        : createResourceChoiceResponse.parse(raw['pending_create']),
  };
}, []);

/**
 * Cast schema for mapping the LaterResourceChoice application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const laterResourceChoiceRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    pending_create:
      raw['pending_create'] == null
        ? raw['pending_create']
        : createResourceChoiceRequest.parse(raw['pending_create']),
  };
}, []);
