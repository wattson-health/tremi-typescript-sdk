import * as core from '../../core';
import { Edit, edit } from './Edit';

/**
 * An addition does not identify an existing step or action.
 */
export interface AddEdit {
  /** Add a new step or action. */
  edit: 'add';
}

/**
 * Cast schema for the AddEdit model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const addEdit = core.cast.identity<AddEdit>();

/**
 * Cast schema for mapping API responses to the AddEdit application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const addEditResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['edit']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, edit: raw['edit'] };
  },
  ['edit'],
);

/**
 * Cast schema for mapping the AddEdit application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const addEditRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { edit: raw['edit'] };
  },
  ['edit'],
);
