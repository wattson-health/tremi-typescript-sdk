import * as core from '../../core';

/**
 * Minimal same-organization author identity, without email or role data.
 */
export interface ConfigurationPublisher {
  /** User ID of the organization member credited with this change. */
  id: string;
  /** Display name of the organization member credited with this change. */
  name: string;
}

/**
 * Cast schema for the ConfigurationPublisher model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configurationPublisher = core.cast.identity<ConfigurationPublisher>();

/**
 * Cast schema for mapping API responses to the ConfigurationPublisher application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configurationPublisherResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'name']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], name: raw['name'] };
  },
  ['id', 'name'],
);

/**
 * Cast schema for mapping the ConfigurationPublisher application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configurationPublisherRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], name: raw['name'] };
  },
  ['id', 'name'],
);
