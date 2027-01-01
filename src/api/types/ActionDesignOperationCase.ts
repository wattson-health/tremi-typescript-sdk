import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import {
  EditorAutomation,
  editorAutomation,
  editorAutomationRequest,
  editorAutomationResponse,
} from './EditorAutomation';
import {
  ActionIntent,
  actionIntent,
  actionIntentRequest,
  actionIntentResponse,
} from './ActionIntent';
import {
  ActionInteractions,
  actionInteractions,
  actionInteractionsRequest,
  actionInteractionsResponse,
} from './ActionInteractions';

/**
 * Propose an edit to one completion action within the current draft.
 */
export interface ActionDesignOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Exact working draft, including changes that have not been saved. */
  automation_context: EditorAutomation;
  /** Goal and action kind for the requested edit. */
  user_intent: ActionIntent;
  /** Exact action selection and ordered clarifications. */
  interaction_context?: ActionInteractions;
}

/**
 * Cast schema for the ActionDesignOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionDesignOperationCase = core.cast.identity<ActionDesignOperationCase>();

/**
 * Cast schema for mapping API responses to the ActionDesignOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionDesignOperationCaseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'trigger',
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
      automation_context:
        raw['automation_context'] == null
          ? raw['automation_context']
          : editorAutomationResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : actionIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : actionInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context', 'user_intent'],
);

/**
 * Cast schema for mapping the ActionDesignOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionDesignOperationCaseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      trigger: raw['trigger'],
      automation_context:
        raw['automation_context'] == null
          ? raw['automation_context']
          : editorAutomationRequest.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : actionIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : actionInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context', 'user_intent'],
);
