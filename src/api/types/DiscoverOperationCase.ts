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
  DiscoveryIntent,
  discoveryIntent,
  discoveryIntentRequest,
  discoveryIntentResponse,
} from './DiscoveryIntent';
import {
  DiscoveryInteractions,
  discoveryInteractions,
  discoveryInteractionsRequest,
  discoveryInteractionsResponse,
} from './DiscoveryInteractions';

/**
 * Discover from the full authorized catalog before restricting model evidence.
 */
export interface DiscoverOperationCase {
  /** * `automatic` - automatic
   * `explicit` - explicit */
  trigger: TriggerEnum;
  /** Ordered request-local observations with an optional explicitly active page. */
  page_context?: PageContext;
  /** An ordered restriction of the real workspace catalog. */
  automation_context?: CatalogRestriction;
  /** Optional goal for discovery beyond the selected page. */
  user_intent?: DiscoveryIntent;
  /** Authorized facts and optional session familiarity for discovery. */
  interaction_context?: DiscoveryInteractions;
}

/**
 * Cast schema for the DiscoverOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoverOperationCase = core.cast.identity<DiscoverOperationCase>();

/**
 * Cast schema for mapping API responses to the DiscoverOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoverOperationCaseResponse = core.cast.object(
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
          : catalogRestrictionResponse.parse(raw['automation_context']),
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : discoveryIntentResponse.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : discoveryInteractionsResponse.parse(raw['interaction_context']),
    };
  },
  ['trigger'],
);

/**
 * Cast schema for mapping the DiscoverOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoverOperationCaseRequest = core.cast.object(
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
      user_intent:
        raw['user_intent'] == null
          ? raw['user_intent']
          : discoveryIntentRequest.parse(raw['user_intent']),
      interaction_context:
        raw['interaction_context'] == null
          ? raw['interaction_context']
          : discoveryInteractionsRequest.parse(raw['interaction_context']),
    };
  },
  ['trigger'],
);
