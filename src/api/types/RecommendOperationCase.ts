import * as core from '../../core';
import { TriggerEnum, triggerEnum } from './TriggerEnum';
import { PageContext, pageContext, pageContextRequest, pageContextResponse } from './PageContext';
import {
  CatalogRestriction,
  catalogRestriction,
  catalogRestrictionRequest,
  catalogRestrictionResponse,
} from './CatalogRestriction';
import {
  RecommendationInteractions,
  recommendationInteractions,
  recommendationInteractionsRequest,
  recommendationInteractionsResponse,
} from './RecommendationInteractions';

/**
 * Rank enabled published automations using page structure and confirmed relationships.
 */
export interface RecommendOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** An ordered restriction of the real workspace catalog. */
  automation_context?: CatalogRestriction;
  /** Request-local user history approved for use in ranking. */
  interaction_context?: RecommendationInteractions;
}

/**
 * Cast schema for the RecommendOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recommendOperationCase = core.cast.identity<RecommendOperationCase>();

/**
 * Cast schema for mapping API responses to the RecommendOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recommendOperationCaseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'trigger',
      'page_context',
      'automation_context',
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
          : catalogRestrictionResponse.parse(raw['automation_context']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : recommendationInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger'],
);

/**
 * Cast schema for mapping the RecommendOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recommendOperationCaseRequest = core.cast.object(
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
          : catalogRestrictionRequest.parse(raw['automation_context']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : recommendationInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger'],
);
