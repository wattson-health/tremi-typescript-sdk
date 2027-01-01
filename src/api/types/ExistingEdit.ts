import * as core from '../../core';
import { ExistingEditEditEnum, existingEditEditEnum } from './ExistingEditEditEnum';

/**
 * A refinement is pinned to one existing step or action.
 */
export interface ExistingEdit {
  edit: ExistingEditEditEnum;
  /** Exact selected step or action key. */
  key: string;
}

/**
 * Cast schema for the ExistingEdit model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const existingEdit = core.cast.identity<ExistingEdit>();

/**
 * Cast schema for mapping API responses to the ExistingEdit application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const existingEditResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['edit', 'key']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, edit: raw['edit'], key: raw['key'] };
  },
  ['edit', 'key'],
);

/**
 * Cast schema for mapping the ExistingEdit application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const existingEditRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { edit: raw['edit'], key: raw['key'] };
  },
  ['edit', 'key'],
);
