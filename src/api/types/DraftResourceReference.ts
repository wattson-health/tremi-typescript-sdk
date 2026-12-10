import * as core from '../../core';

/**
 * Identify one pending setup resource by its stable workflow-local key.
 */
export interface DraftResourceReference {
  /** Key referring to a resource in the draft's setup collection. */
  setup_resource: string;
}

/**
 * Cast schema for the DraftResourceReference model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftResourceReference = core.cast.identity<DraftResourceReference>();

/**
 * Cast schema for mapping API responses to the DraftResourceReference application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftResourceReferenceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['setup_resource']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, setup_resource: raw['setup_resource'] };
  },
  ['setup_resource'],
);

/**
 * Cast schema for mapping the DraftResourceReference application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftResourceReferenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { setup_resource: raw['setup_resource'] };
  },
  ['setup_resource'],
);
