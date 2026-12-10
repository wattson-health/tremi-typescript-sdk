import * as core from '../../../../core';
import { StrategyRunAcknowledge } from '../client/requests/StrategyRunAcknowledge';

/**
 * Require the observed revision and explicit confirmation for ambiguous retries.
 */
export type { StrategyRunAcknowledge };

/**
 * Cast schema for the StrategyRunAcknowledge model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRunAcknowledge = core.cast.identity<StrategyRunAcknowledge>();

/**
 * Cast schema for mapping API responses to the StrategyRunAcknowledge application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRunAcknowledgeResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'acknowledgment_revision',
      'analysis_revision',
      'confirm_possible_duplicate',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      acknowledgment_revision: raw['acknowledgment_revision'],
      analysis_revision: raw['analysis_revision'],
      confirm_possible_duplicate: raw['confirm_possible_duplicate'],
    };
  },
  ['acknowledgment_revision'],
);

/**
 * Cast schema for mapping the StrategyRunAcknowledge application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRunAcknowledgeRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      acknowledgment_revision: raw['acknowledgment_revision'],
      analysis_revision: raw['analysis_revision'],
      confirm_possible_duplicate: raw['confirm_possible_duplicate'],
    };
  },
  ['acknowledgment_revision'],
);
