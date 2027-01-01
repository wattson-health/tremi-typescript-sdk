import * as core from '../../../../core';
import { StrategyTestDispatch } from '../client/requests/StrategyTestDispatch';

/**
 * Submit the same source and values that produced the reviewed delivery.
 */
export type { StrategyTestDispatch };

/**
 * Cast schema for the StrategyTestDispatch model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyTestDispatch = core.cast.identity<StrategyTestDispatch>();

/**
 * Cast schema for mapping API responses to the StrategyTestDispatch application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyTestDispatchResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'inputs',
      'pursuit_step_key',
      'expected_draft_revision',
      'expected_published_version',
      'expected_initial_version',
      'expected_preview_digest',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      inputs: raw['inputs'],
      pursuit_step_key: raw['pursuit_step_key'],
      expected_draft_revision: raw['expected_draft_revision'],
      expected_published_version: raw['expected_published_version'],
      expected_initial_version: raw['expected_initial_version'],
      expected_preview_digest: raw['expected_preview_digest'],
    };
  },
  ['inputs', 'pursuit_step_key', 'expected_preview_digest'],
);

/**
 * Cast schema for mapping the StrategyTestDispatch application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyTestDispatchRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      inputs: raw['inputs'],
      pursuit_step_key: raw['pursuit_step_key'],
      expected_draft_revision: raw['expected_draft_revision'],
      expected_published_version: raw['expected_published_version'],
      expected_initial_version: raw['expected_initial_version'],
      expected_preview_digest: raw['expected_preview_digest'],
    };
  },
  ['inputs', 'pursuit_step_key', 'expected_preview_digest'],
);
