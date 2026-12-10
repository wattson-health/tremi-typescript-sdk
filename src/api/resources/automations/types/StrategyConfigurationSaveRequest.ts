import * as core from '../../../../core';
import {
  StrategyConfiguration,
  strategyConfiguration,
  strategyConfigurationRequest,
  strategyConfigurationResponse,
} from '../../../types/StrategyConfiguration';
import { StrategyConfigurationSaveRequest } from '../client/requests/StrategyConfigurationSaveRequest';

/**
 * Save executable workflow content without changing its live projection.
 */
export type { StrategyConfigurationSaveRequest };

/**
 * Cast schema for the StrategyConfigurationSaveRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyConfigurationSaveRequest =
  core.cast.identity<StrategyConfigurationSaveRequest>();

/**
 * Cast schema for mapping API responses to the StrategyConfigurationSaveRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyConfigurationSaveRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['expected_draft_revision', 'configuration']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      expected_draft_revision: raw['expected_draft_revision'],
      configuration:
        raw['configuration'] == null
          ? raw['configuration']
          : strategyConfigurationResponse.parse(raw['configuration']),
    };
  },
  ['expected_draft_revision', 'configuration'],
);

/**
 * Cast schema for mapping the StrategyConfigurationSaveRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyConfigurationSaveRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      expected_draft_revision: raw['expected_draft_revision'],
      configuration:
        raw['configuration'] == null
          ? raw['configuration']
          : strategyConfigurationRequest.parse(raw['configuration']),
    };
  },
  ['expected_draft_revision', 'configuration'],
);
