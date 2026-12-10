import * as core from '../../core';
import {
  ConfigurationPublicationStatusStatusEnum,
  configurationPublicationStatusStatusEnum,
} from './ConfigurationPublicationStatusStatusEnum';

/**
 * Safe progress for candidate preparation and atomic publication.
 */
export interface ConfigurationPublicationStatus {
  /** UUID of the publication attempt. It identifies the attempt even while the new version is still being prepared. */
  id: string;
  /** * `preparing` - preparing
   * `prepared` - prepared
   * `published` - published
   * `superseded` - superseded
   * `failed` - failed
   * `cleaned` - cleaned */
  status: ConfigurationPublicationStatusStatusEnum;
  /** Draft revision the caller asked this publication attempt to publish. */
  expected_draft_revision?: number;
  /** Machine-readable reason the publication attempt could not finish, when recorded. */
  error_code: string;
  /** Explanation of the publication error that can be shown to the person resolving it. */
  error_message: string;
}

/**
 * Cast schema for the ConfigurationPublicationStatus model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configurationPublicationStatus = core.cast.identity<ConfigurationPublicationStatus>();

/**
 * Cast schema for mapping API responses to the ConfigurationPublicationStatus application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configurationPublicationStatusResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'status',
      'expected_draft_revision',
      'error_code',
      'error_message',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      status: raw['status'],
      expected_draft_revision: raw['expected_draft_revision'],
      error_code: raw['error_code'],
      error_message: raw['error_message'],
    };
  },
  ['id', 'status', 'error_code', 'error_message'],
);

/**
 * Cast schema for mapping the ConfigurationPublicationStatus application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configurationPublicationStatusRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      status: raw['status'],
      expected_draft_revision: raw['expected_draft_revision'],
      error_code: raw['error_code'],
      error_message: raw['error_message'],
    };
  },
  ['id', 'status', 'error_code', 'error_message'],
);
