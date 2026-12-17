import * as core from '../../../../core';
import { ConfigurationDraftToken } from '../client/requests/ConfigurationDraftToken';

/**
 * Revision of the draft you reviewed. Read the current configuration to obtain it.
 */
export type { ConfigurationDraftToken };

/**
 * Cast schema for the ConfigurationDraftToken model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configurationDraftToken = core.cast.identity<ConfigurationDraftToken>();

/**
 * Cast schema for mapping API responses to the ConfigurationDraftToken application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configurationDraftTokenResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['expected_draft_revision']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, expected_draft_revision: raw['expected_draft_revision'] };
  },
  ['expected_draft_revision'],
);

/**
 * Cast schema for mapping the ConfigurationDraftToken application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configurationDraftTokenRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { expected_draft_revision: raw['expected_draft_revision'] };
  },
  ['expected_draft_revision'],
);
