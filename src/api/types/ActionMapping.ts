import * as core from '../../core';
import {
  ActionMappingValue,
  actionMappingValue,
  actionMappingValueRequest,
  actionMappingValueResponse,
} from './ActionMappingValue';

/**
 * Set one native mapping or remove it with a null source.
 */
export interface ActionMapping {
  /** Key of the changed action field. */
  key: string;
  /** Typed value source or null to clear this mapping. */
  value: ActionMappingValue | null;
}

export namespace ActionMapping {
  export type Value = ActionMappingValue;
}

/**
 * Cast schema for the ActionMapping model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionMapping = core.cast.identity<ActionMapping>();

/**
 * Cast schema for mapping API responses to the ActionMapping application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionMappingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'value']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], value: raw['value'] };
  },
  ['key', 'value'],
);

/**
 * Cast schema for mapping the ActionMapping application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionMappingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], value: raw['value'] };
  },
  ['key', 'value'],
);
