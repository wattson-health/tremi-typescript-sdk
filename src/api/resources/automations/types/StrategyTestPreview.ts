import * as core from '../../../../core';
import { StrategyTestPreview } from '../client/requests/StrategyTestPreview';

/**
 * Select exactly one saved communication and optionally render its review.
 */
export type { StrategyTestPreview };

/**
 * Cast schema for the StrategyTestPreview model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyTestPreview = core.cast.identity<StrategyTestPreview>();

/**
 * Cast schema for mapping API responses to the StrategyTestPreview application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyTestPreviewResponse = core.cast.object(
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
    };
  },
  ['pursuit_step_key'],
);

/**
 * Cast schema for mapping the StrategyTestPreview application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyTestPreviewRequest = core.cast.object(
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
    };
  },
  ['pursuit_step_key'],
);
