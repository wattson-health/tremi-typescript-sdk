import * as core from '../../core';

/**
 * Terminal or cancelled outcome for the caller's own request.
 */
export interface AiCancellation {
  /** Cancelled if cancellation won, otherwise the previous terminal outcome. */
  outcome: string;
}

/**
 * Cast schema for the AiCancellation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const aiCancellation = core.cast.identity<AiCancellation>();

/**
 * Cast schema for mapping API responses to the AiCancellation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const aiCancellationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['outcome']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, outcome: raw['outcome'] };
  },
  ['outcome'],
);

/**
 * Cast schema for mapping the AiCancellation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const aiCancellationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { outcome: raw['outcome'] };
  },
  ['outcome'],
);
