import * as core from '../../../../core';
import {
  StrategyAnalysisChange,
  strategyAnalysisChange,
  strategyAnalysisChangeRequest,
  strategyAnalysisChangeResponse,
} from '../../../types/StrategyAnalysisChange';
import {
  StrategyAnalysisAddition,
  strategyAnalysisAddition,
  strategyAnalysisAdditionRequest,
  strategyAnalysisAdditionResponse,
} from '../../../types/StrategyAnalysisAddition';
import {
  StrategyMergedAnalysisAddition,
  strategyMergedAnalysisAddition,
  strategyMergedAnalysisAdditionRequest,
  strategyMergedAnalysisAdditionResponse,
} from '../../../types/StrategyMergedAnalysisAddition';
import { PatchedStrategyAnalysisCorrection } from '../client/requests/PatchedStrategyAnalysisCorrection';

/**
 * Atomically save additions and corrections against viewed revision tokens.
 */
export type { PatchedStrategyAnalysisCorrection };

/**
 * Cast schema for the PatchedStrategyAnalysisCorrection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const patchedStrategyAnalysisCorrection =
  core.cast.identity<PatchedStrategyAnalysisCorrection>();

/**
 * Cast schema for mapping API responses to the PatchedStrategyAnalysisCorrection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const patchedStrategyAnalysisCorrectionResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'analysis_revision',
    'acknowledgment_revision',
    'changes',
    'additions',
    'merged_changes',
    'merged_additions',
    'computed_changes',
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
    changes: Array.isArray(raw['changes'])
      ? (raw['changes'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisChangeResponse.parse(v),
        )
      : (raw['changes'] as any),
    additions: Array.isArray(raw['additions'])
      ? (raw['additions'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisAdditionResponse.parse(v),
        )
      : (raw['additions'] as any),
    merged_changes: Array.isArray(raw['merged_changes'])
      ? (raw['merged_changes'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisChangeResponse.parse(v),
        )
      : (raw['merged_changes'] as any),
    merged_additions: Array.isArray(raw['merged_additions'])
      ? (raw['merged_additions'] as any[]).map((v: any) =>
          v == null ? v : strategyMergedAnalysisAdditionResponse.parse(v),
        )
      : (raw['merged_additions'] as any),
    computed_changes: Array.isArray(raw['computed_changes'])
      ? (raw['computed_changes'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisChangeResponse.parse(v),
        )
      : (raw['computed_changes'] as any),
  };
}, []);

/**
 * Cast schema for mapping the PatchedStrategyAnalysisCorrection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const patchedStrategyAnalysisCorrectionRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    analysis_revision: raw['analysis_revision'],
    acknowledgment_revision: raw['acknowledgment_revision'],
    changes: Array.isArray(raw['changes'])
      ? (raw['changes'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisChangeRequest.parse(v),
        )
      : (raw['changes'] as any),
    additions: Array.isArray(raw['additions'])
      ? (raw['additions'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisAdditionRequest.parse(v),
        )
      : (raw['additions'] as any),
    merged_changes: Array.isArray(raw['merged_changes'])
      ? (raw['merged_changes'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisChangeRequest.parse(v),
        )
      : (raw['merged_changes'] as any),
    merged_additions: Array.isArray(raw['merged_additions'])
      ? (raw['merged_additions'] as any[]).map((v: any) =>
          v == null ? v : strategyMergedAnalysisAdditionRequest.parse(v),
        )
      : (raw['merged_additions'] as any),
    computed_changes: Array.isArray(raw['computed_changes'])
      ? (raw['computed_changes'] as any[]).map((v: any) =>
          v == null ? v : strategyAnalysisChangeRequest.parse(v),
        )
      : (raw['computed_changes'] as any),
  };
}, []);
