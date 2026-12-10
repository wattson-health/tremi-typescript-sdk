import * as core from '../../core';

/**
 * A safe publication dependency and its reviewed version.
 */
export interface ConfigurationDependency {
  /** UUID of the configured capability. Use this as a key in dependency_versions. */
  id: string;
  /** Display name of the configured capability so a reviewer can identify the dependency. */
  name: string;
  /** Version of this configured capability at the time of the check. Pair it with its UUID in dependency_versions. */
  version: number;
}

/**
 * Cast schema for the ConfigurationDependency model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configurationDependency = core.cast.identity<ConfigurationDependency>();

/**
 * Cast schema for mapping API responses to the ConfigurationDependency application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configurationDependencyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'name', 'version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], name: raw['name'], version: raw['version'] };
  },
  ['id', 'name', 'version'],
);

/**
 * Cast schema for mapping the ConfigurationDependency application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configurationDependencyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], name: raw['name'], version: raw['version'] };
  },
  ['id', 'name', 'version'],
);
