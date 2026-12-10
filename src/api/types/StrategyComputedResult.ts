import * as core from '../../core';
import {
  StrategyComputedParameter,
  strategyComputedParameter,
  strategyComputedParameterRequest,
  strategyComputedParameterResponse,
} from './StrategyComputedParameter';

/**
 * Computation timing and the ordered saved parameters for workflow review.
 */
export interface StrategyComputedResult {
  /** UUID of this calculation result for the run. */
  id: string;
  /** Time the current calculation result was produced. */
  computed_at: string;
  /** Revision of the inputs or analysis from which this result was calculated. */
  source_revision: number;
  /** Elapsed time in milliseconds for the operation or calculation. */
  duration_ms: number;
  /** Whether the result was calculated from an earlier source revision. */
  outdated: boolean;
  /** Named values captured, merged or computed for this result. */
  parameters: StrategyComputedParameter[];
}

/**
 * Cast schema for the StrategyComputedResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyComputedResult = core.cast.identity<StrategyComputedResult>();

/**
 * Cast schema for mapping API responses to the StrategyComputedResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyComputedResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'computed_at',
      'source_revision',
      'duration_ms',
      'outdated',
      'parameters',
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
      computed_at: raw['computed_at'],
      source_revision: raw['source_revision'],
      duration_ms: raw['duration_ms'],
      outdated: raw['outdated'],
      parameters: Array.isArray(raw['parameters'])
        ? (raw['parameters'] as any[]).map((v: any) =>
            v == null ? v : strategyComputedParameterResponse.parse(v),
          )
        : (raw['parameters'] as any),
    };
  },
  ['id', 'computed_at', 'source_revision', 'duration_ms', 'outdated', 'parameters'],
);

/**
 * Cast schema for mapping the StrategyComputedResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyComputedResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      computed_at: raw['computed_at'],
      source_revision: raw['source_revision'],
      duration_ms: raw['duration_ms'],
      outdated: raw['outdated'],
      parameters: Array.isArray(raw['parameters'])
        ? (raw['parameters'] as any[]).map((v: any) =>
            v == null ? v : strategyComputedParameterRequest.parse(v),
          )
        : (raw['parameters'] as any),
    };
  },
  ['id', 'computed_at', 'source_revision', 'duration_ms', 'outdated', 'parameters'],
);
