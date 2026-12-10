import * as core from '../../core';
import { Type394Enum, type394Enum } from './Type394Enum';

/**
 * Claim a workflow-owned key independently of any conversation.
 */
export interface StrategyMergedAnalysisAddition {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** * `string` - string
   * `number` - number
   * `boolean` - boolean
   * `json` - json */
  type: Type394Enum;
  /** Value supplied for this field, interpreted according to its declared type. */
  value?: unknown | null;
}

/**
 * Cast schema for the StrategyMergedAnalysisAddition model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyMergedAnalysisAddition = core.cast.identity<StrategyMergedAnalysisAddition>();

/**
 * Cast schema for mapping API responses to the StrategyMergedAnalysisAddition application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisAdditionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['key', 'type', 'value']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, key: raw['key'], type: raw['type'], value: raw['value'] };
  },
  ['key', 'type'],
);

/**
 * Cast schema for mapping the StrategyMergedAnalysisAddition application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyMergedAnalysisAdditionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { key: raw['key'], type: raw['type'], value: raw['value'] };
  },
  ['key', 'type'],
);
