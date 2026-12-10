import * as core from '../../core';

/**
 * Retain legacy follow-up settings for connection compatibility.
 */
export interface AutotaskTaskNoteConfig {
  /** Legacy maximum extra follow-up attempts associated with a task note. Supply a nonnegative integer or null. */
  retell_n_retry_limit?: number | null;
  /** Legacy wait in days between task-note follow-ups. Supply a positive integer or null. */
  retell_n_retry_delay_days?: number | null;
}

/**
 * Cast schema for the AutotaskTaskNoteConfig model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const autotaskTaskNoteConfig = core.cast.identity<AutotaskTaskNoteConfig>();

/**
 * Cast schema for mapping API responses to the AutotaskTaskNoteConfig application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const autotaskTaskNoteConfigResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['retell_n_retry_limit', 'retell_n_retry_delay_days']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    retell_n_retry_limit: raw['retell_n_retry_limit'],
    retell_n_retry_delay_days: raw['retell_n_retry_delay_days'],
  };
}, []);

/**
 * Cast schema for mapping the AutotaskTaskNoteConfig application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const autotaskTaskNoteConfigRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    retell_n_retry_limit: raw['retell_n_retry_limit'],
    retell_n_retry_delay_days: raw['retell_n_retry_delay_days'],
  };
}, []);
