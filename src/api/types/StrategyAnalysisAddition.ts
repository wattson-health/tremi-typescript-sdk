import * as core from '../../core';
import { Type394Enum, type394Enum } from './Type394Enum';

/**
 * Add one locally owned value to an existing conversation result.
 */
export interface StrategyAnalysisAddition {
  /** UUID of the observed or calculated result used as evidence. */
  result_id: string;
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
 * Cast schema for the StrategyAnalysisAddition model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisAddition = core.cast.identity<StrategyAnalysisAddition>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisAddition application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisAdditionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['result_id', 'key', 'type', 'value']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      result_id: raw['result_id'],
      key: raw['key'],
      type: raw['type'],
      value: raw['value'],
    };
  },
  ['result_id', 'key', 'type'],
);

/**
 * Cast schema for mapping the StrategyAnalysisAddition application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisAdditionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { result_id: raw['result_id'], key: raw['key'], type: raw['type'], value: raw['value'] };
  },
  ['result_id', 'key', 'type'],
);
