import * as core from '../../core';
import {
  IncomingAnalysisField,
  incomingAnalysisField,
  incomingAnalysisFieldRequest,
  incomingAnalysisFieldResponse,
} from './IncomingAnalysisField';

/**
 * Add known incoming-analysis fields on phone-number choices for Call or Chat.
 */
export interface PublicDraftSetupOption {
  /** Value supplied for this field, interpreted according to its declared type. */
  value: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  /** Receiving agent fields for this phone number and requested Call or Chat channel. An empty list means the agent declares no fields. A null value means the definition is unknown. Omitted for other types of choices or channels. */
  incoming_analysis_fields?: IncomingAnalysisField[] | null;
}

/**
 * Cast schema for the PublicDraftSetupOption model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicDraftSetupOption = core.cast.identity<PublicDraftSetupOption>();

/**
 * Cast schema for mapping API responses to the PublicDraftSetupOption application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicDraftSetupOptionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['value', 'label', 'incoming_analysis_fields']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      value: raw['value'],
      label: raw['label'],
      incoming_analysis_fields: Array.isArray(raw['incoming_analysis_fields'])
        ? (raw['incoming_analysis_fields'] as any[]).map((v: any) =>
            v == null ? v : incomingAnalysisFieldResponse.parse(v),
          )
        : (raw['incoming_analysis_fields'] as any),
    };
  },
  ['value', 'label'],
);

/**
 * Cast schema for mapping the PublicDraftSetupOption application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicDraftSetupOptionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      value: raw['value'],
      label: raw['label'],
      incoming_analysis_fields: Array.isArray(raw['incoming_analysis_fields'])
        ? (raw['incoming_analysis_fields'] as any[]).map((v: any) =>
            v == null ? v : incomingAnalysisFieldRequest.parse(v),
          )
        : (raw['incoming_analysis_fields'] as any),
    };
  },
  ['value', 'label'],
);
