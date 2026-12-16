import * as core from '../../core';
import {
  DraftCompletionConditionsItem,
  draftCompletionConditionsItem,
  draftCompletionConditionsItemRequest,
  draftCompletionConditionsItemResponse,
} from './DraftCompletionConditionsItem';
import {
  StrategyCompletionTimeoutSchema,
  strategyCompletionTimeoutSchema,
  strategyCompletionTimeoutSchemaRequest,
  strategyCompletionTimeoutSchemaResponse,
} from './StrategyCompletionTimeoutSchema';
import { DraftCompletionConditions } from './DraftCompletionConditions';

/**
 * Preserve completion conditions and their existing timeout rules.
 */
export interface DraftCompletion {
  /** Any one supported condition completes the objective. Required evidence depends on the selected rule. SMS replies and incoming receipts belong in pursuit stop. */
  conditions?: DraftCompletionConditionsItem[];
  /** Maximum time the workflow will wait for its completion condition. */
  timeout?: StrategyCompletionTimeoutSchema | null;
}

export namespace DraftCompletion {
  export type Conditions = DraftCompletionConditions;
  export namespace Conditions {
    export type Item = DraftCompletionConditionsItem;
  }
}

/**
 * Cast schema for the DraftCompletion model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftCompletion = core.cast.identity<DraftCompletion>();

/**
 * Cast schema for mapping API responses to the DraftCompletion application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftCompletionResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['conditions', 'timeout']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    conditions: raw['conditions'],
    timeout:
      raw['timeout'] == null
        ? raw['timeout']
        : strategyCompletionTimeoutSchemaResponse.parse(raw['timeout']),
  };
}, []);

/**
 * Cast schema for mapping the DraftCompletion application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftCompletionRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    conditions: raw['conditions'],
    timeout:
      raw['timeout'] == null
        ? raw['timeout']
        : strategyCompletionTimeoutSchemaRequest.parse(raw['timeout']),
  };
}, []);
