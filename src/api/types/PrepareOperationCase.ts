import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import { PageContext, pageContext, pageContextRequest, pageContextResponse } from './PageContext';
import {
  AuthorIntent,
  authorIntent,
  authorIntentRequest,
  authorIntentResponse,
} from './AuthorIntent';
import {
  PrepareInteractions,
  prepareInteractions,
  prepareInteractionsRequest,
  prepareInteractionsResponse,
} from './PrepareInteractions';

/**
 * Prepare reviewed text within the user-selected evidence boundary.
 */
export interface PrepareOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** Requested new workflow or authorized edit. */
  user_intent: AuthorIntent;
  /** Exact edited or selected text and optional destination. */
  interaction_context?: PrepareInteractions;
}

/**
 * Cast schema for the PrepareOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const prepareOperationCase = core.cast.identity<PrepareOperationCase>();

/**
 * Cast schema for mapping API responses to the PrepareOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const prepareOperationCaseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'trigger',
      'page_context',
      'user_intent',
      'interaction_context',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      trigger: raw['trigger'],
      page_context:
        raw['page_context'] == null
          ? raw['page_context']
          : pageContextResponse.parse(raw['page_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : authorIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : prepareInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);

/**
 * Cast schema for mapping the PrepareOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const prepareOperationCaseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      trigger: raw['trigger'],
      page_context:
        raw['page_context'] == null
          ? raw['page_context']
          : pageContextRequest.parse(raw['page_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : authorIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : prepareInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);
