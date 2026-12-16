import * as core from '../../core';

/**
 * Display a receiving agent's declared analysis field without its prompt.
 */
export interface IncomingAnalysisField {
  /** Field name available to incoming conversation conditions. */
  name: string;
  /** Declared analysis type for this field on the receiving agent. */
  type: string;
}

/**
 * Cast schema for the IncomingAnalysisField model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const incomingAnalysisField = core.cast.identity<IncomingAnalysisField>();

/**
 * Cast schema for mapping API responses to the IncomingAnalysisField application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const incomingAnalysisFieldResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'type']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, name: raw['name'], type: raw['type'] };
  },
  ['name', 'type'],
);

/**
 * Cast schema for mapping the IncomingAnalysisField application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const incomingAnalysisFieldRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { name: raw['name'], type: raw['type'] };
  },
  ['name', 'type'],
);
