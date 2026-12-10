import * as core from '../../core';
import {
  CreateResourceChoice,
  createResourceChoice,
  createResourceChoiceRequest,
  createResourceChoiceResponse,
} from './CreateResourceChoice';

/**
 * Select an existing resource, retaining optional unfinished creation answers.
 */
export interface ExistingResourceChoice {
  /** Identifier of the selected organization-owned setup resource. */
  resource_id: string;
  /** Whether preparation still needs to create a selected resource. */
  pending_create?: CreateResourceChoice | null;
}

/**
 * Cast schema for the ExistingResourceChoice model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const existingResourceChoice = core.cast.identity<ExistingResourceChoice>();

/**
 * Cast schema for mapping API responses to the ExistingResourceChoice application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const existingResourceChoiceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['resource_id', 'pending_create']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      resource_id: raw['resource_id'],
      pending_create:
        raw['pending_create'] == null
          ? raw['pending_create']
          : createResourceChoiceResponse.parse(raw['pending_create']),
    };
  },
  ['resource_id'],
);

/**
 * Cast schema for mapping the ExistingResourceChoice application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const existingResourceChoiceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      resource_id: raw['resource_id'],
      pending_create:
        raw['pending_create'] == null
          ? raw['pending_create']
          : createResourceChoiceRequest.parse(raw['pending_create']),
    };
  },
  ['resource_id'],
);
