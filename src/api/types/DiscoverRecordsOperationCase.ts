import * as core from '../../core';
import {
  DiscoverRecordsOperationCaseTriggerEnum,
  discoverRecordsOperationCaseTriggerEnum,
} from './DiscoverRecordsOperationCaseTriggerEnum';
import {
  RecordDiscoveryPageContext,
  recordDiscoveryPageContext,
  recordDiscoveryPageContextRequest,
  recordDiscoveryPageContextResponse,
} from './RecordDiscoveryPageContext';

/**
 * Run discovery after the user expressly requests a read of page records.
 */
export interface DiscoverRecordsOperationCase {
  /** * `explicit` - explicit */
  trigger: DiscoverRecordsOperationCaseTriggerEnum;
  /** Capture graphs available to record discovery. */
  page_context: RecordDiscoveryPageContext;
}

/**
 * Cast schema for the DiscoverRecordsOperationCase model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const discoverRecordsOperationCase = core.cast.identity<DiscoverRecordsOperationCase>();

/**
 * Cast schema for mapping API responses to the DiscoverRecordsOperationCase application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const discoverRecordsOperationCaseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['trigger', 'page_context']);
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
          : recordDiscoveryPageContextResponse.parse(raw['page_context']),
    };
  },
  ['trigger', 'page_context'],
);

/**
 * Cast schema for mapping the DiscoverRecordsOperationCase application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const discoverRecordsOperationCaseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      trigger: raw['trigger'],
      page_context:
        raw['page_context'] == null
          ? raw['page_context']
          : recordDiscoveryPageContextRequest.parse(raw['page_context']),
    };
  },
  ['trigger', 'page_context'],
);
