import * as core from '../../core';
import {
  PopulationInputStateStateEnum,
  populationInputStateStateEnum,
} from './PopulationInputStateStateEnum';

/**
 * Current state of an input slot without its raw or typed value.
 */
export interface PopulationInputState {
  /** Requested input key. */
  key: string;
  /** * `blank` - blank
   * `filled` - filled
   * `manual` - manual
   * `cleared` - cleared
   * `locked` - locked */
  state: PopulationInputStateStateEnum;
}

/**
 * Cast schema for the PopulationInputState model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationInputState = core.cast.identity<PopulationInputState>();

/**
 * Cast schema for mapping API responses to the PopulationInputState application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationInputStateResponse = core.cast.object(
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
 * Cast schema for mapping the PopulationInputState application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationInputStateRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], state: raw['state'] };
  },
  ['key', 'state'],
);
