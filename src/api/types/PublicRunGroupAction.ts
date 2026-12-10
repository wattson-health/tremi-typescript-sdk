import * as core from '../../core';
import {
  PublicRunGroup,
  publicRunGroup,
  publicRunGroupRequest,
  publicRunGroupResponse,
} from './PublicRunGroup';

/**
 * Summarize the group and report how many runs the operation affected.
 */
export interface PublicRunGroupAction {
  /** Summarize a group and available operations without exposing member identity data. */
  group: PublicRunGroup;
  /** Number of affected runs that changed state because of the group command. */
  changed_count?: number;
  /** Number of group members that kept their previous state after the requested operation. */
  unchanged_count?: number;
}

/**
 * Cast schema for the PublicRunGroupAction model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicRunGroupAction = core.cast.identity<PublicRunGroupAction>();

/**
 * Cast schema for mapping API responses to the PublicRunGroupAction application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicRunGroupActionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['group', 'changed_count', 'unchanged_count']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      group: raw['group'] == null ? raw['group'] : publicRunGroupResponse.parse(raw['group']),
      changed_count: raw['changed_count'],
      unchanged_count: raw['unchanged_count'],
    };
  },
  ['group'],
);

/**
 * Cast schema for mapping the PublicRunGroupAction application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicRunGroupActionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      group: raw['group'] == null ? raw['group'] : publicRunGroupRequest.parse(raw['group']),
      changed_count: raw['changed_count'],
      unchanged_count: raw['unchanged_count'],
    };
  },
  ['group'],
);
