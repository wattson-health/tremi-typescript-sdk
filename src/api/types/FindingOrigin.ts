import * as core from '../../core';
import { FindingOriginKindEnum, findingOriginKindEnum } from './FindingOriginKindEnum';

/**
 * Tie a descriptor to the exact run and owning result class.
 */
export interface FindingOrigin {
  /** * `individual` - individual
   * `merged` - merged
   * `computed` - computed */
  kind: FindingOriginKindEnum;
  /** Run owning this finding. */
  run_id: string;
  /** Individual, merged or computed result ID. */
  result_id: string;
  /** Required for an individual conversation result and excluded for other results. */
  attempt_id?: string;
}

/**
 * Cast schema for the FindingOrigin model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const findingOrigin = core.cast.identity<FindingOrigin>();

/**
 * Cast schema for mapping API responses to the FindingOrigin application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const findingOriginResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['kind', 'run_id', 'result_id', 'attempt_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      kind: raw['kind'],
      run_id: raw['run_id'],
      result_id: raw['result_id'],
      attempt_id: raw['attempt_id'],
    };
  },
  ['kind', 'run_id', 'result_id'],
);

/**
 * Cast schema for mapping the FindingOrigin application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const findingOriginRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      kind: raw['kind'],
      run_id: raw['run_id'],
      result_id: raw['result_id'],
      attempt_id: raw['attempt_id'],
    };
  },
  ['kind', 'run_id', 'result_id'],
);
