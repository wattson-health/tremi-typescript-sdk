import * as core from '../../core';
import { AiFieldRoleEnum, aiFieldRoleEnum } from './AiFieldRoleEnum';

/**
 * A host-confirmed mapping from a durable field identity to a captured observation.
 */
export interface ObservedRelationship {
  /** Request-local page reference. */
  page_ref: string;
  /** Node reference within that page. */
  ref: string;
  /** Durable structural identity recovered from this observation. */
  saved_ref: string;
  /** * `source` - source
   * `destination` - destination */
  role: AiFieldRoleEnum;
}

/**
 * Cast schema for the ObservedRelationship model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const observedRelationship = core.cast.identity<ObservedRelationship>();

/**
 * Cast schema for mapping API responses to the ObservedRelationship application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const observedRelationshipResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['page_ref', 'ref', 'saved_ref', 'role']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      saved_ref: raw['saved_ref'],
      role: raw['role'],
    };
  },
  ['page_ref', 'ref', 'saved_ref', 'role'],
);

/**
 * Cast schema for mapping the ObservedRelationship application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const observedRelationshipRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      saved_ref: raw['saved_ref'],
      role: raw['role'],
    };
  },
  ['page_ref', 'ref', 'saved_ref', 'role'],
);
