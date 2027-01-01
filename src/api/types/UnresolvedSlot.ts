import * as core from '../../core';
import { UnresolvedSlotStateEnum, unresolvedSlotStateEnum } from './UnresolvedSlotStateEnum';

/**
 * An input slot that must not be changed by the host.
 */
export interface UnresolvedSlot {
  /** Input key from the requested row. */
  key: string;
  state: UnresolvedSlotStateEnum;
}

/**
 * Cast schema for the UnresolvedSlot model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const unresolvedSlot = core.cast.identity<UnresolvedSlot>();

/**
 * Cast schema for mapping API responses to the UnresolvedSlot application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const unresolvedSlotResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'state']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], state: raw['state'] };
  },
  ['key', 'state'],
);

/**
 * Cast schema for mapping the UnresolvedSlot application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const unresolvedSlotRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], state: raw['state'] };
  },
  ['key', 'state'],
);
