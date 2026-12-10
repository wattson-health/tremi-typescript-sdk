import * as core from '../../core';

/**
 * Describe skip eligibility and the required optimistic token.
 */
export interface PublicActionSkipControls {
  /** Whether this particular action is eligible to be skipped with the displayed evidence. */
  can_skip: boolean;
  /** Reason options or captured values could not be loaded. */
  unavailable_reason: string;
  /** Version of the execution evidence reviewed by the caller. Use it to guard action changes. */
  action_version: string;
}

/**
 * Cast schema for the PublicActionSkipControls model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicActionSkipControls = core.cast.identity<PublicActionSkipControls>();

/**
 * Cast schema for mapping API responses to the PublicActionSkipControls application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicActionSkipControlsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['can_skip', 'unavailable_reason', 'action_version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      can_skip: raw['can_skip'],
      unavailable_reason: raw['unavailable_reason'],
      action_version: raw['action_version'],
    };
  },
  ['can_skip', 'unavailable_reason', 'action_version'],
);

/**
 * Cast schema for mapping the PublicActionSkipControls application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicActionSkipControlsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      can_skip: raw['can_skip'],
      unavailable_reason: raw['unavailable_reason'],
      action_version: raw['action_version'],
    };
  },
  ['can_skip', 'unavailable_reason', 'action_version'],
);
