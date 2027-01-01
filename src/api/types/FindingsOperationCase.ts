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
  FindingsIntent,
  findingsIntent,
  findingsIntentRequest,
  findingsIntentResponse,
} from './FindingsIntent';
import {
  FindingsInteractions,
  findingsInteractions,
  findingsInteractionsRequest,
  findingsInteractionsResponse,
} from './FindingsInteractions';

/**
 * Propose additional findings within a selected phone or chat step.
 */
export interface FindingsOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** Exact working draft, including changes that have not been saved. */
  automation_context?: EditorAutomation;
  /** Goal for additional extraction definitions. */
  user_intent: FindingsIntent;
  /** Retain prior decisions about finding definitions. */
  interaction_context?: FindingsInteractions;
}

/**
 * Cast schema for the FindingsOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const findingsOperationCase = core.cast.identity<FindingsOperationCase>();

/**
 * Cast schema for mapping API responses to the FindingsOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const findingsOperationCaseResponse = core.cast.object(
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
          : findingsIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : findingsInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);

/**
 * Cast schema for mapping the FindingsOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const findingsOperationCaseRequest = core.cast.object(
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
          : findingsIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : findingsInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'user_intent'],
);
