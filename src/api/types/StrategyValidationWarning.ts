import * as core from '../../core';

/**
 * Describe a finding and its effect on workflow publication or activation.
 */
export interface StrategyValidationWarning {
  /** Stable category identifying the kind of workflow finding. */
  code: string;
  /** Dot-separated wire field path with zero-based list indices, rooted at config or draft_setup. */
  path: string;
  /** Explain what to review or change in the workflow. */
  message: string;
  /** True when this must be resolved before publishing or enabling. The draft can still be saved. */
  blocks_publication: boolean;
}

/**
 * Cast schema for the StrategyValidationWarning model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyValidationWarning = core.cast.identity<StrategyValidationWarning>();

/**
 * Cast schema for mapping API responses to the StrategyValidationWarning application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyValidationWarningResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['code', 'path', 'message', 'blocks_publication']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      code: raw['code'],
      path: raw['path'],
      message: raw['message'],
      blocks_publication: raw['blocks_publication'],
    };
  },
  ['code', 'path', 'message', 'blocks_publication'],
);

/**
 * Cast schema for mapping the StrategyValidationWarning application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyValidationWarningRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      code: raw['code'],
      path: raw['path'],
      message: raw['message'],
      blocks_publication: raw['blocks_publication'],
    };
  },
  ['code', 'path', 'message', 'blocks_publication'],
);
