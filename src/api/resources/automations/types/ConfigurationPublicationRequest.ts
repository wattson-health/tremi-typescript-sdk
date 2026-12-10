import * as core from '../../../../core';
import { ConfigurationPublicationRequest } from '../client/requests/ConfigurationPublicationRequest';

/**
 * Idempotent publication of the exact draft the user reviewed.
 */
export type { ConfigurationPublicationRequest };

/**
 * Cast schema for the ConfigurationPublicationRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configurationPublicationRequest =
  core.cast.identity<ConfigurationPublicationRequest>();

/**
 * Cast schema for mapping API responses to the ConfigurationPublicationRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configurationPublicationRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'expected_draft_revision',
      'idempotency_key',
      'activate',
      'dependency_versions',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      expected_draft_revision: raw['expected_draft_revision'],
      idempotency_key: raw['idempotency_key'],
      activate: raw['activate'],
      dependency_versions: raw['dependency_versions'],
    };
  },
  ['expected_draft_revision', 'idempotency_key'],
);

/**
 * Cast schema for mapping the ConfigurationPublicationRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configurationPublicationRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      expected_draft_revision: raw['expected_draft_revision'],
      idempotency_key: raw['idempotency_key'],
      activate: raw['activate'],
      dependency_versions: raw['dependency_versions'],
    };
  },
  ['expected_draft_revision', 'idempotency_key'],
);
