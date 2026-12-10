import * as core from '../../core';
import {
  AnalysisDefinition,
  analysisDefinition,
  analysisDefinitionRequest,
  analysisDefinitionResponse,
} from './AnalysisDefinition';
import {
  AnalysisCorrectionHistory,
  analysisCorrectionHistory,
  analysisCorrectionHistoryRequest,
  analysisCorrectionHistoryResponse,
} from './AnalysisCorrectionHistory';
import {
  MergedAnalysisSource,
  mergedAnalysisSource,
  mergedAnalysisSourceRequest,
  mergedAnalysisSourceResponse,
} from './MergedAnalysisSource';

/**
 * Reuse typed review fields while exposing workflow ownership and refresh history.
 */
export interface StrategyMergedAnalysisParameter {
  /** UUID of the merged analysis field that can be corrected at the current revision. */
  id: string;
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** User-facing label for this field or resource. */
  display_name: string;
  /** Value constraints and ownership, including locally authored JSON fields. */
  definition: AnalysisDefinition;
  /** Whether the capture originally included a value for this field. */
  original_present: boolean;
  /** Value captured before any manual corrections. */
  original_value?: unknown | null;
  /** Whether someone changed this field after the original observation. */
  has_correction: boolean;
  /** Whether a current value exists after applying corrections and optional overrides. */
  effective_present: boolean;
  /** Current value after applying corrections or overrides. */
  effective_value?: unknown | null;
  /** Ordered corrections and audit evidence retained for this captured value. */
  history?: AnalysisCorrectionHistory[];
  /** Whether the current view hides a sensitive value. */
  redacted?: boolean;
  /** Whether the value was explicitly entered by a reviewer. */
  manual: boolean;
  /** Where the configured or captured value comes from. */
  source?: MergedAnalysisSource | null;
}

/**
 * Cast schema for the StrategyMergedAnalysisParameter model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyMergedAnalysisParameter =
  core.cast.identity<StrategyMergedAnalysisParameter>();

/**
 * Cast schema for mapping API responses to the StrategyMergedAnalysisParameter application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisParameterResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'key',
      'display_name',
      'definition',
      'original_present',
      'original_value',
      'has_correction',
      'effective_present',
      'effective_value',
      'history',
      'redacted',
      'manual',
      'source',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      key: raw['key'],
      display_name: raw['display_name'],
      definition:
        raw['definition'] == null
          ? raw['definition']
          : analysisDefinitionResponse.parse(raw['definition']),
      original_present: raw['original_present'],
      original_value: raw['original_value'],
      has_correction: raw['has_correction'],
      effective_present: raw['effective_present'],
      effective_value: raw['effective_value'],
      history: Array.isArray(raw['history'])
        ? (raw['history'] as any[]).map((v: any) =>
            v == null ? v : analysisCorrectionHistoryResponse.parse(v),
          )
        : (raw['history'] as any),
      redacted: raw['redacted'],
      manual: raw['manual'],
      source:
        raw['source'] == null ? raw['source'] : mergedAnalysisSourceResponse.parse(raw['source']),
    };
  },
  [
    'id',
    'key',
    'display_name',
    'definition',
    'original_present',
    'has_correction',
    'effective_present',
    'manual',
  ],
);

/**
 * Cast schema for mapping the StrategyMergedAnalysisParameter application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisParameterRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      key: raw['key'],
      display_name: raw['display_name'],
      definition:
        raw['definition'] == null
          ? raw['definition']
          : analysisDefinitionRequest.parse(raw['definition']),
      original_present: raw['original_present'],
      original_value: raw['original_value'],
      has_correction: raw['has_correction'],
      effective_present: raw['effective_present'],
      effective_value: raw['effective_value'],
      history: Array.isArray(raw['history'])
        ? (raw['history'] as any[]).map((v: any) =>
            v == null ? v : analysisCorrectionHistoryRequest.parse(v),
          )
        : (raw['history'] as any),
      redacted: raw['redacted'],
      manual: raw['manual'],
      source:
        raw['source'] == null ? raw['source'] : mergedAnalysisSourceRequest.parse(raw['source']),
    };
  },
  [
    'id',
    'key',
    'display_name',
    'definition',
    'original_present',
    'has_correction',
    'effective_present',
    'manual',
  ],
);
