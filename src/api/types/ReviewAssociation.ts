import * as core from '../../core';
import { AiFieldRoleEnum, aiFieldRoleEnum } from './AiFieldRoleEnum';
import { Channel690Enum, channel690Enum } from './Channel690Enum';

/**
 * One proposed or manually confirmed field relationship in the normalized draft.
 */
export interface ReviewAssociation {
  /** Request-local page reference. */
  page_ref: string;
  /** Node reference within that page. */
  ref: string;
  /** * `source` - source
   * `destination` - destination */
  role: AiFieldRoleEnum;
  /** Reusable workflow input or extraction key. */
  key: string;
  channel?: Channel690Enum;
}

/**
 * Cast schema for the ReviewAssociation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const reviewAssociation = core.cast.identity<ReviewAssociation>();

/**
 * Cast schema for mapping API responses to the ReviewAssociation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const reviewAssociationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['page_ref', 'ref', 'role', 'key', 'channel']);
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
      role: raw['role'],
      key: raw['key'],
      channel: raw['channel'],
    };
  },
  ['page_ref', 'ref', 'role', 'key'],
);

/**
 * Cast schema for mapping the ReviewAssociation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const reviewAssociationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      role: raw['role'],
      key: raw['key'],
      channel: raw['channel'],
    };
  },
  ['page_ref', 'ref', 'role', 'key'],
);
