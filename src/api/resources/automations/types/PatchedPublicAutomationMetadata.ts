import * as core from '../../../../core';
import { Status082Enum, status082Enum } from '../../../types/Status082Enum';
import { PatchedPublicAutomationMetadata } from '../client/requests/PatchedPublicAutomationMetadata';

/**
 * Edit display metadata without changing the published executable configuration.
 */
export type { PatchedPublicAutomationMetadata };

/**
 * Cast schema for the PatchedPublicAutomationMetadata model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const patchedPublicAutomationMetadata =
  core.cast.identity<PatchedPublicAutomationMetadata>();

/**
 * Cast schema for mapping API responses to the PatchedPublicAutomationMetadata application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const patchedPublicAutomationMetadataResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['id', 'name', 'description', 'status', 'version']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    id: raw['id'],
    name: raw['name'],
    description: raw['description'],
    status: raw['status'],
    version: raw['version'],
  };
}, []);

/**
 * Cast schema for mapping the PatchedPublicAutomationMetadata application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const patchedPublicAutomationMetadataRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    id: raw['id'],
    name: raw['name'],
    description: raw['description'],
    status: raw['status'],
    version: raw['version'],
  };
}, []);
