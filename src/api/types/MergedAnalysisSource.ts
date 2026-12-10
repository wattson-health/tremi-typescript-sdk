import * as core from '../../core';

/**
 * Conversation identity used for navigation without duplicating its values.
 */
export interface MergedAnalysisSource {
  /** UUID of the observed or calculated result used as evidence. */
  result_id: string;
  /** UUID of this individual communication attempt. Use it to read the transcript or message content for that attempt. */
  communication_record_id: string;
  /** Relative URL for reading the exact communication attempt identified by communication_record_id, including an earlier retry. */
  communication_record_url?: string;
  /** Stable key for the outreach step that owns this attempt or rule. */
  step_key: string;
  /** One-based number of this communication attempt within its dispatch. */
  attempt_number: number;
  /** Transport used for the communication, such as voice, AI text, SMS or email. */
  channel: string;
}

/**
 * Cast schema for the MergedAnalysisSource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const mergedAnalysisSource = core.cast.identity<MergedAnalysisSource>();

/**
 * Cast schema for mapping API responses to the MergedAnalysisSource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const mergedAnalysisSourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'result_id',
      'communication_record_id',
      'communication_record_url',
      'step_key',
      'attempt_number',
      'channel',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      result_id: raw['result_id'],
      communication_record_id: raw['communication_record_id'],
      communication_record_url: raw['communication_record_url'],
      step_key: raw['step_key'],
      attempt_number: raw['attempt_number'],
      channel: raw['channel'],
    };
  },
  ['result_id', 'communication_record_id', 'step_key', 'attempt_number', 'channel'],
);

/**
 * Cast schema for mapping the MergedAnalysisSource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const mergedAnalysisSourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      result_id: raw['result_id'],
      communication_record_id: raw['communication_record_id'],
      communication_record_url: raw['communication_record_url'],
      step_key: raw['step_key'],
      attempt_number: raw['attempt_number'],
      channel: raw['channel'],
    };
  },
  ['result_id', 'communication_record_id', 'step_key', 'attempt_number', 'channel'],
);
