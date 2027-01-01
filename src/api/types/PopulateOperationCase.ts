import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import {
  PopulationPageContext,
  populationPageContext,
  populationPageContextRequest,
  populationPageContextResponse,
} from './PopulationPageContext';
import {
  PopulationAutomation,
  populationAutomation,
  populationAutomationRequest,
  populationAutomationResponse,
} from './PopulationAutomation';
import {
  PopulationIntent,
  populationIntent,
  populationIntentRequest,
  populationIntentResponse,
} from './PopulationIntent';
import {
  PopulationInteractions,
  populationInteractions,
  populationInteractionsRequest,
  populationInteractionsResponse,
} from './PopulationInteractions';

/**
 * Remote population is read-only and does not transport browser values.
 */
export interface PopulateOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered page descriptors, preserving the explicit active page. */
  page_context?: PopulationPageContext;
  /** Authorized published form or locally declared unsaved inputs. */
  automation_context: PopulationAutomation;
  /** Distinguish a deliberate fill from a reviewed suggestion. */
  user_intent?: PopulationIntent;
  /** One form scope or one collection scope with unique ordered references. */
  interaction_context: PopulationInteractions;
}

/**
 * Cast schema for the PopulateOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populateOperationCase = core.cast.identity<PopulateOperationCase>();

/**
 * Cast schema for mapping API responses to the PopulateOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populateOperationCaseResponse = core.cast.object(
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
          : populationPageContextResponse.parse(raw['page_context']),
      automation_context:
        raw['automation_context'] == null
          ? raw['automation_context']
          : populationAutomationResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : populationIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : populationInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context', 'interaction_context'],
);

/**
 * Cast schema for mapping the PopulateOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populateOperationCaseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      trigger: raw['trigger'],
      page_context:
        raw['page_context'] == null
          ? raw['page_context']
          : populationPageContextRequest.parse(raw['page_context']),
      automation_context:
        raw['automation_context'] == null
          ? raw['automation_context']
          : populationAutomationRequest.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : populationIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : populationInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'automation_context', 'interaction_context'],
);
