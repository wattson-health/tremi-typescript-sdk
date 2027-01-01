import * as core from '../../core';
import { Kind3F9Enum, kind3F9Enum } from './Kind3F9Enum';
import { EditC69Enum, editC69Enum } from './EditC69Enum';

/**
 * Goal and action kind for the requested edit.
 */
export interface ActionIntent {
  /** User's desired outcome for this operation. */
  goal: string;
  action_kind: Kind3F9Enum;
  /** * `add` - add
   * `refine` - refine
   * `replace` - replace */
  edit?: EditC69Enum;
}

/**
 * Cast schema for the ActionIntent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionIntent = core.cast.identity<ActionIntent>();

/**
 * Cast schema for mapping API responses to the ActionIntent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionIntentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['goal', 'action_kind', 'edit']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, goal: raw['goal'], action_kind: raw['action_kind'], edit: raw['edit'] };
  },
  ['goal', 'action_kind'],
);

/**
 * Cast schema for mapping the ActionIntent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionIntentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { goal: raw['goal'], action_kind: raw['action_kind'], edit: raw['edit'] };
  },
  ['goal', 'action_kind'],
);
