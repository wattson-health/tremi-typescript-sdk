import * as core from '../../core';

/**
 * An eligible automation, pinned to its published form.
 */
export interface RankedAutomation {
  /** ID of an enabled, published workspace automation. */
  automation_id: string;
  /** Publication used when ranking this automation. */
  published_version: number;
  /** Whether the user has used or mapped this workflow here. */
  familiar: boolean;
}

/**
 * Cast schema for the RankedAutomation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const rankedAutomation = core.cast.identity<RankedAutomation>();

/**
 * Cast schema for mapping API responses to the RankedAutomation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const rankedAutomationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['automation_id', 'published_version', 'familiar']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      automation_id: raw['automation_id'],
      published_version: raw['published_version'],
      familiar: raw['familiar'],
    };
  },
  ['automation_id', 'published_version', 'familiar'],
);

/**
 * Cast schema for mapping the RankedAutomation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const rankedAutomationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      automation_id: raw['automation_id'],
      published_version: raw['published_version'],
      familiar: raw['familiar'],
    };
  },
  ['automation_id', 'published_version', 'familiar'],
);
