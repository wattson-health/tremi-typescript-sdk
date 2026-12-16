import * as core from '../../core';
import { RoleEnum, roleEnum } from './RoleEnum';

/**
 * One turn of dialogue. Historical free text may lack a speaker and timing.
 */
export interface TranscriptTurn {
  /** Speaker recorded for this turn. Null for dialogue recovered from historical plain text.

* `agent` - agent
* `user` - user */
  role: RoleEnum | null;
  /** Permitted text captured in this turn of dialogue. */
  content: string;
  /** Call start offset in seconds from the mixed recording. Zero also serves as the playback fallback when timing is missing. */
  start?: number;
  /** Call end offset in seconds from the mixed recording. Defaults to zero when timing is missing. */
  end?: number;
  /** Absolute creation time of the first chat message in this turn. Omitted when unknown. */
  created_at?: string;
}

/**
 * Cast schema for the TranscriptTurn model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const transcriptTurn = core.cast.identity<TranscriptTurn>();

/**
 * Cast schema for mapping API responses to the TranscriptTurn application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const transcriptTurnResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['role', 'content', 'start', 'end', 'created_at']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      role: raw['role'],
      content: raw['content'],
      start: raw['start'],
      end: raw['end'],
      created_at: raw['created_at'],
    };
  },
  ['role', 'content'],
);

/**
 * Cast schema for mapping the TranscriptTurn application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const transcriptTurnRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      role: raw['role'],
      content: raw['content'],
      start: raw['start'],
      end: raw['end'],
      created_at: raw['created_at'],
    };
  },
  ['role', 'content'],
);
