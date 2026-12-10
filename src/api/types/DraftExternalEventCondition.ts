import * as core from '../../core';
import {
  DraftExternalEventConditionEventId,
  draftExternalEventConditionEventId,
  draftExternalEventConditionEventIdRequest,
  draftExternalEventConditionEventIdResponse,
} from './DraftExternalEventConditionEventId';
import {
  StrategyExternalEventCorrelationSchema,
  strategyExternalEventCorrelationSchema,
  strategyExternalEventCorrelationSchemaRequest,
  strategyExternalEventCorrelationSchemaResponse,
} from './StrategyExternalEventCorrelationSchema';

/**
 * Keep event correlation while its account or event still needs setup.
 */
export interface DraftExternalEventCondition {
  /** UUID of the accepted event used by the action or run. */
  event_id: DraftExternalEventConditionEventId;
  /** Correlate a delivered external event to the correct Strategy run.

Fields:
  run_input: Required scalar Strategy input captured on the target run.
  event_json_path: Restricted JSONPath locating the matching event value. */
  correlation: StrategyExternalEventCorrelationSchema;
}

export namespace DraftExternalEventCondition {
  export type EventId = DraftExternalEventConditionEventId;
}

/**
 * Cast schema for the DraftExternalEventCondition model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftExternalEventCondition = core.cast.identity<DraftExternalEventCondition>();

/**
 * Cast schema for mapping API responses to the DraftExternalEventCondition application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftExternalEventConditionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['event_id', 'correlation']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      event_id: raw['event_id'],
      correlation:
        raw['correlation'] == null
          ? raw['correlation']
          : strategyExternalEventCorrelationSchemaResponse.parse(raw['correlation']),
    };
  },
  ['event_id', 'correlation'],
);

/**
 * Cast schema for mapping the DraftExternalEventCondition application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftExternalEventConditionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      event_id: raw['event_id'],
      correlation:
        raw['correlation'] == null
          ? raw['correlation']
          : strategyExternalEventCorrelationSchemaRequest.parse(raw['correlation']),
    };
  },
  ['event_id', 'correlation'],
);
