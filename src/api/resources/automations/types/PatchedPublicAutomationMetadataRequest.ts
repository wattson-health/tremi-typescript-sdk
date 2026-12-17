import * as core from '../../../../core';
import { PatchedPublicAutomationMetadataRequest } from '../client/requests/PatchedPublicAutomationMetadataRequest';

/**
 * Describe the name and description an integration can edit on an automation.
 */
export type { PatchedPublicAutomationMetadataRequest };

/**
 * Cast schema for the PatchedPublicAutomationMetadataRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const patchedPublicAutomationMetadataRequest =
  core.cast.identity<PatchedPublicAutomationMetadataRequest>();

/**
 * Cast schema for mapping API responses to the PatchedPublicAutomationMetadataRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const patchedPublicAutomationMetadataRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['name', 'description']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, name: raw['name'], description: raw['description'] };
}, []);

/**
 * Cast schema for mapping the PatchedPublicAutomationMetadataRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const patchedPublicAutomationMetadataRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { name: raw['name'], description: raw['description'] };
}, []);
