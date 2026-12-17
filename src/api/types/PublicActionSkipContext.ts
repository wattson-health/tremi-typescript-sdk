import * as core from '../../core';
import {
  PublicActionSkipControls,
  publicActionSkipControls,
  publicActionSkipControlsRequest,
  publicActionSkipControlsResponse,
} from './PublicActionSkipControls';
import {
  ActionReplacementField,
  actionReplacementField,
  actionReplacementFieldRequest,
  actionReplacementFieldResponse,
} from './ActionReplacementField';

/**
 * Show the revisions and replacement fields needed to skip an action.
 */
export interface PublicActionSkipContext {
  /** Revision of the visible analysis. Send the current revision with a correction to avoid overwriting later changes. */
  analysis_revision: number;
  /** Revision of the run's review acknowledgment. Send the value from the current analysis to protect against stale edits and actions. */
  acknowledgment_revision: number;
  /** Show whether the action can be skipped and which version to review. */
  controls: PublicActionSkipControls;
  /** Field definitions available on this component or chosen analysis. */
  fields: ActionReplacementField[];
  /** Text for explaining how the current workflow continues after this step. */
  continuation_notice: string;
}

/**
 * Cast schema for the PublicActionSkipContext model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicActionSkipContext = core.cast.identity<PublicActionSkipContext>();

/**
 * Cast schema for mapping API responses to the PublicActionSkipContext application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicActionSkipContextResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'analysis_revision',
      'acknowledgment_revision',
      'controls',
      'fields',
      'continuation_notice',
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
      controls:
        raw['controls'] == null
          ? raw['controls']
          : publicActionSkipControlsResponse.parse(raw['controls']),
      fields: Array.isArray(raw['fields'])
        ? (raw['fields'] as any[]).map((v: any) =>
            v == null ? v : actionReplacementFieldResponse.parse(v),
          )
        : (raw['fields'] as any),
      continuation_notice: raw['continuation_notice'],
    };
  },
  ['analysis_revision', 'acknowledgment_revision', 'controls', 'fields', 'continuation_notice'],
);

/**
 * Cast schema for mapping the PublicActionSkipContext application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicActionSkipContextRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      analysis_revision: raw['analysis_revision'],
      acknowledgment_revision: raw['acknowledgment_revision'],
      controls:
        raw['controls'] == null
          ? raw['controls']
          : publicActionSkipControlsRequest.parse(raw['controls']),
      fields: Array.isArray(raw['fields'])
        ? (raw['fields'] as any[]).map((v: any) =>
            v == null ? v : actionReplacementFieldRequest.parse(v),
          )
        : (raw['fields'] as any),
      continuation_notice: raw['continuation_notice'],
    };
  },
  ['analysis_revision', 'acknowledgment_revision', 'controls', 'fields', 'continuation_notice'],
);
