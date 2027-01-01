import * as core from '../../core';

/**
 * Optimistic identity of the persisted automation independent of working edits.
 */
export interface DraftTarget {
  /** Existing automation in the authenticated workspace. */
  automation_id: string;
  /** Current configuration draft revision, including zero before the first save. */
  draft_revision: number;
  /** Current executable automation version. */
  version: number;
}

/**
 * Cast schema for the DraftTarget model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftTarget = core.cast.identity<DraftTarget>();

/**
 * Cast schema for mapping API responses to the DraftTarget application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftTargetResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['automation_id', 'draft_revision', 'version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      automation_id: raw['automation_id'],
      draft_revision: raw['draft_revision'],
      version: raw['version'],
    };
  },
  ['automation_id', 'draft_revision', 'version'],
);

/**
 * Cast schema for mapping the DraftTarget application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftTargetRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      automation_id: raw['automation_id'],
      draft_revision: raw['draft_revision'],
      version: raw['version'],
    };
  },
  ['automation_id', 'draft_revision', 'version'],
);
