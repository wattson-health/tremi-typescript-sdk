import * as core from '../../core';

/**
 * The captured text of a call or chat, when available.
 */
export interface TranscriptContent {
  /** Human-readable dialogue captured for this one call or AI text conversation. */
  transcript: string;
}

/**
 * Cast schema for the TranscriptContent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const transcriptContent = core.cast.identity<TranscriptContent>();

/**
 * Cast schema for mapping API responses to the TranscriptContent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const transcriptContentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['transcript']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, transcript: raw['transcript'] };
  },
  ['transcript'],
);

/**
 * Cast schema for mapping the TranscriptContent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const transcriptContentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { transcript: raw['transcript'] };
  },
  ['transcript'],
);
