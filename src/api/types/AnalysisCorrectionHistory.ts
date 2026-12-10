import * as core from '../../core';

/**
 * Who added, corrected or restored a value and the value used at that time.
 */
export interface AnalysisCorrectionHistory {
  /** Time the review entry recorded this change. */
  changed_at: string;
  /** Recorded identity of the person who saved the change, when available. */
  edited_by: string | null;
  /** Whether this history entry removed a correction and restored the original value. */
  restored_original: boolean;
  /** Value supplied for this field, interpreted according to its declared type. */
  value?: unknown | null;
  /** Provider event or automation trigger information used to start or match this run. */
  event?: string;
}

/**
 * Cast schema for the AnalysisCorrectionHistory model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analysisCorrectionHistory = core.cast.identity<AnalysisCorrectionHistory>();

/**
 * Cast schema for mapping API responses to the AnalysisCorrectionHistory application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analysisCorrectionHistoryResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'changed_at',
      'edited_by',
      'restored_original',
      'value',
      'event',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      changed_at: raw['changed_at'],
      edited_by: raw['edited_by'],
      restored_original: raw['restored_original'],
      value: raw['value'],
      event: raw['event'],
    };
  },
  ['changed_at', 'edited_by', 'restored_original'],
);

/**
 * Cast schema for mapping the AnalysisCorrectionHistory application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analysisCorrectionHistoryRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      changed_at: raw['changed_at'],
      edited_by: raw['edited_by'],
      restored_original: raw['restored_original'],
      value: raw['value'],
      event: raw['event'],
    };
  },
  ['changed_at', 'edited_by', 'restored_original'],
);
