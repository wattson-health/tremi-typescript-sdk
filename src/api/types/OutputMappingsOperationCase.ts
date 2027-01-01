import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import { PageContext, pageContext, pageContextRequest, pageContextResponse } from './PageContext';
import {
  MappingAutomation,
  mappingAutomation,
  mappingAutomationRequest,
  mappingAutomationResponse,
} from './MappingAutomation';
import {
  MappingIntent,
  mappingIntent,
  mappingIntentRequest,
  mappingIntentResponse,
} from './MappingIntent';
import {
  MappingInteractions,
  mappingInteractions,
  mappingInteractionsRequest,
  mappingInteractionsResponse,
} from './MappingInteractions';

/**
 * Suggest compatible editable targets for the exact selected findings.
 */
export interface OutputMappingsOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** Use published, authorized saved relationships for the selected automation. */
  automation_context?: MappingAutomation;
  /** Optional mapping guidance without result values. */
  user_intent?: MappingIntent;
  /** Selected scalar descriptors and explicitly shared hints. */
  interaction_context: MappingInteractions;
}

/**
 * Cast schema for the OutputMappingsOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const outputMappingsOperationCase = core.cast.identity<OutputMappingsOperationCase>();

/**
 * Cast schema for mapping API responses to the OutputMappingsOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const outputMappingsOperationCaseResponse = core.cast.object(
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
          : mappingAutomationResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : mappingIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : mappingInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'interaction_context'],
);

/**
 * Cast schema for mapping the OutputMappingsOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const outputMappingsOperationCaseRequest = core.cast.object(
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
          : mappingAutomationRequest.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : mappingIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : mappingInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger', 'interaction_context'],
);
