import * as core from '../../core';
import { AiPreparedEditModeEnum, aiPreparedEditModeEnum } from './AiPreparedEditModeEnum';
import {
  PreparedOperationResultDestination,
  preparedOperationResultDestination,
  preparedOperationResultDestinationRequest,
  preparedOperationResultDestinationResponse,
} from './PreparedOperationResultDestination';

/**
 * Proposed text only, with an optional destination for later approval.
 */
export interface PreparedOperationResult {
  /** Prepared text for review or manual copying. */
  text: string;
  mode: AiPreparedEditModeEnum;
  /** Suggested editable internal target. Null permits manual copying. */
  destination: PreparedOperationResultDestination | null;
  /** Why the proposal fits the selected evidence. */
  reason: string;
}

export namespace PreparedOperationResult {
  export interface Destination {
    page_ref: PreparedOperationResultDestination['page_ref'];
    ref: PreparedOperationResultDestination['ref'];
  }
}

/**
 * Cast schema for the PreparedOperationResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const preparedOperationResult = core.cast.identity<PreparedOperationResult>();

/**
 * Cast schema for mapping API responses to the PreparedOperationResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const preparedOperationResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['text', 'mode', 'destination', 'reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      text: raw['text'],
      mode: raw['mode'],
      destination:
        raw['destination'] == null
          ? raw['destination']
          : preparedOperationResultDestinationResponse.parse(raw['destination']),
      reason: raw['reason'],
    };
  },
  ['text', 'mode', 'destination', 'reason'],
);

/**
 * Cast schema for mapping the PreparedOperationResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const preparedOperationResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      text: raw['text'],
      mode: raw['mode'],
      destination:
        raw['destination'] == null
          ? raw['destination']
          : preparedOperationResultDestinationRequest.parse(raw['destination']),
      reason: raw['reason'],
    };
  },
  ['text', 'mode', 'destination', 'reason'],
);
