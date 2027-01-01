import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import { PageContext, pageContext, pageContextRequest, pageContextResponse } from './PageContext';
import {
  MatchAutomation,
  matchAutomation,
  matchAutomationRequest,
  matchAutomationResponse,
} from './MatchAutomation';
import { MatchIntent, matchIntent, matchIntentRequest, matchIntentResponse } from './MatchIntent';
import {
  MatchInteractions,
  matchInteractions,
  matchInteractionsRequest,
  matchInteractionsResponse,
} from './MatchInteractions';

/**
 * Match selected inputs against one approved evidence scope.
 */
export interface MatchOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** One pinned published form or explicitly supplied unsaved fields. */
  automation_context: MatchAutomation;
  /** User guidance for resolving unclear source labels. */
  user_intent?: MatchIntent;
  /** Facts and confirmed descriptors approved for source matching. */
  interaction_context?: MatchInteractions;
}

/**
 * Cast schema for the MatchOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const matchOperationCase = core.cast.identity<MatchOperationCase>();

/**
 * Cast schema for mapping API responses to the MatchOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const matchOperationCaseResponse = core.cast.object(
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
          : matchAutomationResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : matchIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : matchInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context'],
);

/**
 * Cast schema for mapping the MatchOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const matchOperationCaseRequest = core.cast.object(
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
          : matchAutomationRequest.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : matchIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : matchInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context'],
);
