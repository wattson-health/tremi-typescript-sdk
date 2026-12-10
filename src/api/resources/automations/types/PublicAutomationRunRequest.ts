import * as core from '../../../../core';
import { PublicAutomationRunRequest } from '../client/requests/PublicAutomationRunRequest';

/**
 * Document the object shape produced by the shared run input validation.
 */
export type { PublicAutomationRunRequest };

/**
 * Cast schema for the PublicAutomationRunRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAutomationRunRequest = core.cast.identity<PublicAutomationRunRequest>();

/**
 * Cast schema for mapping API responses to the PublicAutomationRunRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAutomationRunRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['inputs', 'metadata', 'scheduled_at']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      inputs: raw['inputs'],
      metadata: raw['metadata'],
      scheduled_at: raw['scheduled_at'],
    };
  },
  ['inputs'],
);

/**
 * Cast schema for mapping the PublicAutomationRunRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAutomationRunRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { inputs: raw['inputs'], metadata: raw['metadata'], scheduled_at: raw['scheduled_at'] };
  },
  ['inputs'],
);
