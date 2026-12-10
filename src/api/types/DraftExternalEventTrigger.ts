import * as core from '../../core';
import {
  DraftExternalEventTriggerEventId,
  draftExternalEventTriggerEventId,
  draftExternalEventTriggerEventIdRequest,
  draftExternalEventTriggerEventIdResponse,
} from './DraftExternalEventTriggerEventId';

/**
 * Keep event input mappings while the receiving event is being configured.
 */
export interface DraftExternalEventTrigger {
  /** UUID of the accepted event used by the action or run. */
  event_id: DraftExternalEventTriggerEventId;
  /** Map from automation inputs to the values read from the source event or run. */
  input_mapping: Record<string, string>;
}

export namespace DraftExternalEventTrigger {
  export type EventId = DraftExternalEventTriggerEventId;
}

/**
 * Cast schema for the DraftExternalEventTrigger model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftExternalEventTrigger = core.cast.identity<DraftExternalEventTrigger>();

/**
 * Cast schema for mapping API responses to the DraftExternalEventTrigger application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftExternalEventTriggerResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['event_id', 'input_mapping']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, event_id: raw['event_id'], input_mapping: raw['input_mapping'] };
  },
  ['event_id', 'input_mapping'],
);

/**
 * Cast schema for mapping the DraftExternalEventTrigger application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftExternalEventTriggerRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { event_id: raw['event_id'], input_mapping: raw['input_mapping'] };
  },
  ['event_id', 'input_mapping'],
);
