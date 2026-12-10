import * as core from '../../../../core';
import { ActionSkipRequest } from '../client/requests/ActionSkipRequest';

/**
 * Bind a skip and optional canonical replacement to the displayed run state.
 */
export type { ActionSkipRequest };

/**
 * Cast schema for the ActionSkipRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionSkipRequest = core.cast.identity<ActionSkipRequest>();

/**
 * Cast schema for mapping API responses to the ActionSkipRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionSkipRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'analysis_revision',
      'acknowledgment_revision',
      'observed_action_version',
      'replacement_result',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      analysis_revision: raw['analysis_revision'],
      acknowledgment_revision: raw['acknowledgment_revision'],
      observed_action_version: raw['observed_action_version'],
      replacement_result: raw['replacement_result'],
    };
  },
  ['analysis_revision', 'acknowledgment_revision', 'observed_action_version'],
);

/**
 * Cast schema for mapping the ActionSkipRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionSkipRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      analysis_revision: raw['analysis_revision'],
      acknowledgment_revision: raw['acknowledgment_revision'],
      observed_action_version: raw['observed_action_version'],
      replacement_result: raw['replacement_result'],
    };
  },
  ['analysis_revision', 'acknowledgment_revision', 'observed_action_version'],
);
