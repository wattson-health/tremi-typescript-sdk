import * as core from '../../core';
import { Channel690Enum, channel690Enum } from './Channel690Enum';

/**
 * Goal for additional extraction definitions.
 */
export interface FindingsIntent {
  /** User's desired outcome for this operation. */
  goal: string;
  channel: Channel690Enum;
}

/**
 * Cast schema for the FindingsIntent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const findingsIntent = core.cast.identity<FindingsIntent>();

/**
 * Cast schema for mapping API responses to the FindingsIntent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const findingsIntentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['goal', 'channel']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, goal: raw['goal'], channel: raw['channel'] };
  },
  ['goal', 'channel'],
);

/**
 * Cast schema for mapping the FindingsIntent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const findingsIntentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { goal: raw['goal'], channel: raw['channel'] };
  },
  ['goal', 'channel'],
);
