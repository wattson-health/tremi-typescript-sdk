import * as core from '../../core';
import {
  ComputedParameterDefinition,
  computedParameterDefinition,
  computedParameterDefinitionRequest,
  computedParameterDefinitionResponse,
} from './ComputedParameterDefinition';
import {
  AnalysisCorrectionHistory,
  analysisCorrectionHistory,
  analysisCorrectionHistoryRequest,
  analysisCorrectionHistoryResponse,
} from './AnalysisCorrectionHistory';

/**
 * Built values with dependency-aware masking, failures and refresh provenance.
 */
export interface StrategyComputedParameter {
  /** UUID of the computed field to use if submitting a correction. */
  id: string;
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** User-facing label for this field or resource. */
  display_name: string;
  /** One JSONata expression and its reviewer-editable output contract.

Keys identify outputs across action references. Output schemas constrain
values without fetching external schema resources. Null is allowed unless
the optional JSON Schema excludes it. */
  definition: ComputedParameterDefinition;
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
  /** Machine-readable classification of the operation's latest error, when available. */
  error_code: string;
  /** Location of the failing token or expression in the submitted calculation. */
  error_position: number | null;
  /** Expose actionable fixed messages, never raw evaluator exceptions. */
  error_message?: string;
  /** Whether the result was calculated from an earlier source revision. */
  outdated: boolean;
}

/**
 * Cast schema for the StrategyComputedParameter model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyComputedParameter = core.cast.identity<StrategyComputedParameter>();

/**
 * Cast schema for mapping API responses to the StrategyComputedParameter application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyComputedParameterResponse = core.cast.object(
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
      'error_code',
      'error_position',
      'error_message',
      'outdated',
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
          : computedParameterDefinitionResponse.parse(raw['definition']),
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
      error_code: raw['error_code'],
      error_position: raw['error_position'],
      error_message: raw['error_message'],
      outdated: raw['outdated'],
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
    'error_code',
    'error_position',
    'outdated',
  ],
);

/**
 * Cast schema for mapping the StrategyComputedParameter application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyComputedParameterRequest = core.cast.object(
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
          : computedParameterDefinitionRequest.parse(raw['definition']),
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
      error_code: raw['error_code'],
      error_position: raw['error_position'],
      error_message: raw['error_message'],
      outdated: raw['outdated'],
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
    'error_code',
    'error_position',
    'outdated',
  ],
);
