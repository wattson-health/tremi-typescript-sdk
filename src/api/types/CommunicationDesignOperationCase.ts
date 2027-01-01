import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import { PageContext, pageContext, pageContextRequest, pageContextResponse } from './PageContext';
import {
  EditorAutomation,
  editorAutomation,
  editorAutomationRequest,
  editorAutomationResponse,
} from './EditorAutomation';
import {
  CommunicationIntent,
  communicationIntent,
  communicationIntentRequest,
  communicationIntentResponse,
} from './CommunicationIntent';
import {
  CommunicationInteractions,
  communicationInteractions,
  communicationInteractionsRequest,
  communicationInteractionsResponse,
} from './CommunicationInteractions';

/**
 * Review one new or revised communication.
 */
export interface CommunicationDesignOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** Exact working draft, including changes that have not been saved. */
  automation_context?: EditorAutomation;
  /** Describe the exact scope of a channel-specific edit. */
  user_intent: CommunicationIntent;
  /** Select at most one existing step and preserve clarification order. */
  interaction_context?: CommunicationInteractions;
}

/**
 * Cast schema for the CommunicationDesignOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationDesignOperationCase =
  core.cast.identity<CommunicationDesignOperationCase>();

/**
 * Cast schema for mapping API responses to the CommunicationDesignOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationDesignOperationCaseResponse = core.cast.object(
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
          : editorAutomationResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : communicationIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : communicationInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);

/**
 * Cast schema for mapping the CommunicationDesignOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationDesignOperationCaseRequest = core.cast.object(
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
          : editorAutomationRequest.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : communicationIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : communicationInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);
