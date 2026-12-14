import * as core from '../../../../core';
import { ActionsRerunCreateRequest } from '../client/requests/ActionsRerunCreateRequest';

/**
 * An empty object requests a deliberate replay.
 */
export type { ActionsRerunCreateRequest };

/**
 * Cast schema for the ActionsRerunCreateRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const actionsRerunCreateRequest = core.cast.identity<ActionsRerunCreateRequest>();

/**
 * Cast schema for mapping API responses to the ActionsRerunCreateRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const actionsRerunCreateRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras };
}, []);

/**
 * Cast schema for mapping the ActionsRerunCreateRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const actionsRerunCreateRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {};
}, []);
