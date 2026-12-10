import * as core from '../../core';
import {
  StrategyMergedAnalysisParameter,
  strategyMergedAnalysisParameter,
  strategyMergedAnalysisParameterRequest,
  strategyMergedAnalysisParameterResponse,
} from './StrategyMergedAnalysisParameter';

/**
 * The saved workflow projection and whether conversation sources have changed.
 */
export interface StrategyMergedAnalysisResult {
  /** UUID of the result combining observations from the run's eligible conversations. */
  id: string;
  /** Time the current merged result was saved. */
  merged_at: string;
  /** Whether the result was calculated from an earlier source revision. */
  outdated: boolean;
  /** Named values captured, merged or computed for this result. */
  parameters: StrategyMergedAnalysisParameter[];
}

/**
 * Cast schema for the StrategyMergedAnalysisResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyMergedAnalysisResult = core.cast.identity<StrategyMergedAnalysisResult>();

/**
 * Cast schema for mapping API responses to the StrategyMergedAnalysisResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'merged_at', 'outdated', 'parameters']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      merged_at: raw['merged_at'],
      outdated: raw['outdated'],
      parameters: Array.isArray(raw['parameters'])
        ? (raw['parameters'] as any[]).map((v: any) =>
            v == null ? v : strategyMergedAnalysisParameterResponse.parse(v),
          )
        : (raw['parameters'] as any),
    };
  },
  ['id', 'merged_at', 'outdated', 'parameters'],
);

/**
 * Cast schema for mapping the StrategyMergedAnalysisResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      merged_at: raw['merged_at'],
      outdated: raw['outdated'],
      parameters: Array.isArray(raw['parameters'])
        ? (raw['parameters'] as any[]).map((v: any) =>
            v == null ? v : strategyMergedAnalysisParameterRequest.parse(v),
          )
        : (raw['parameters'] as any),
    };
  },
  ['id', 'merged_at', 'outdated', 'parameters'],
);
