import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import {
  AnalysisAutomation,
  analysisAutomation,
  analysisAutomationRequest,
  analysisAutomationResponse,
} from './AnalysisAutomation';
import {
  AuthorIntent,
  authorIntent,
  authorIntentRequest,
  authorIntentResponse,
} from './AuthorIntent';
import {
  AnalysisInteractions,
  analysisInteractions,
  analysisInteractionsRequest,
  analysisInteractionsResponse,
} from './AnalysisInteractions';

/**
 * Investigate only authorized run evidence for one explicit question.
 */
export interface AnalysisOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Authorize evidence belonging to this exact automation. */
  automation_context: AnalysisAutomation;
  /** Requested new workflow or authorized edit. */
  user_intent: AuthorIntent;
  /** Limit selected evidence before any reading or provider dispatch. */
  interaction_context?: AnalysisInteractions;
}

/**
 * Cast schema for the AnalysisOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analysisOperationCase = core.cast.identity<AnalysisOperationCase>();

/**
 * Cast schema for mapping API responses to the AnalysisOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analysisOperationCaseResponse = core.cast.object(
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
          : analysisAutomationResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : authorIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : analysisInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context', 'user_intent'],
);

/**
 * Cast schema for mapping the AnalysisOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analysisOperationCaseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      trigger: raw['trigger'],
      automation_context:
        raw['automation_context'] == null
          ? raw['automation_context']
          : analysisAutomationRequest.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : authorIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : analysisInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context', 'user_intent'],
);
