import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import { PageContext, pageContext, pageContextRequest, pageContextResponse } from './PageContext';
import {
  AuthorAutomation,
  authorAutomation,
  authorAutomationRequest,
  authorAutomationResponse,
} from './AuthorAutomation';
import {
  AuthorIntent,
  authorIntent,
  authorIntentRequest,
  authorIntentResponse,
} from './AuthorIntent';
import {
  AuthorInteractions,
  authorInteractions,
  authorInteractionsRequest,
  authorInteractionsResponse,
} from './AuthorInteractions';

/**
 * Author a reviewable native draft or refine the current working state.
 */
export interface AuthorOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** Persisted identity and current unsaved working state. */
  automation_context?: AuthorAutomation;
  /** Requested new workflow or authorized edit. */
  user_intent: AuthorIntent;
  /** Authorized selections and previous user decisions in review order. */
  interaction_context?: AuthorInteractions;
}

/**
 * Cast schema for the AuthorOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const authorOperationCase = core.cast.identity<AuthorOperationCase>();

/**
 * Cast schema for mapping API responses to the AuthorOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const authorOperationCaseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'trigger',
      'page_context',
      'automation_context',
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
      automation_context:
        raw['automation_context'] == null
          ? raw['automation_context']
          : authorAutomationResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : authorIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : authorInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);

/**
 * Cast schema for mapping the AuthorOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const authorOperationCaseRequest = core.cast.object(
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
      automation_context:
        raw['automation_context'] == null
          ? raw['automation_context']
          : authorAutomationRequest.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : authorIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : authorInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);
