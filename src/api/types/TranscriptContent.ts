import * as core from '../../core';
import {
  TranscriptTurn,
  transcriptTurn,
  transcriptTurnRequest,
  transcriptTurnResponse,
} from './TranscriptTurn';

/**
 * Dialogue and optional recording for one call or chat attempt.
 */
export interface TranscriptContent {
  /** Ordered dialogue from one permitted source. Null when only a recording is available. */
  transcript: TranscriptTurn[] | null;
  /** Stored mixed recording URL for this call, returned only on request. Null when unavailable or restricted. Use directly without passing the Tremi API key. */
  recording_url?: string | null;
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
    const __declaredKeys = new Set<string>(['transcript', 'recording_url']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      transcript: Array.isArray(raw['transcript'])
        ? (raw['transcript'] as any[]).map((v: any) =>
            v == null ? v : transcriptTurnResponse.parse(v),
          )
        : (raw['transcript'] as any),
      recording_url: raw['recording_url'],
    };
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
    return {
      transcript: Array.isArray(raw['transcript'])
        ? (raw['transcript'] as any[]).map((v: any) =>
            v == null ? v : transcriptTurnRequest.parse(v),
          )
        : (raw['transcript'] as any),
      recording_url: raw['recording_url'],
    };
  },
  ['transcript'],
);
