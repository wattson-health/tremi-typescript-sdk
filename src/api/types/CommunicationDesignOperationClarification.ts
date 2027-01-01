import * as core from '../../core';
import { AiClarificationKindEnum, aiClarificationKindEnum } from './AiClarificationKindEnum';

export interface CommunicationDesignOperationClarification {
  /** Request identity supplied by the caller. */
  request_id: string;
  /** * `clarification` - clarification */
  status: 'clarification';
  /** Answer this question in a fresh request with the earlier decisions. */
  question: string;
}

/**
 * Cast schema for the CommunicationDesignOperationClarification model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationDesignOperationClarification =
  core.cast.identity<CommunicationDesignOperationClarification>();

/**
 * Cast schema for mapping API responses to the CommunicationDesignOperationClarification application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationDesignOperationClarificationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['request_id', 'status', 'question']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      request_id: raw['request_id'],
      status: raw['status'],
      question: raw['question'],
    };
  },
  ['request_id', 'status', 'question'],
);

/**
 * Cast schema for mapping the CommunicationDesignOperationClarification application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationDesignOperationClarificationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { request_id: raw['request_id'], status: raw['status'], question: raw['question'] };
  },
  ['request_id', 'status', 'question'],
);
