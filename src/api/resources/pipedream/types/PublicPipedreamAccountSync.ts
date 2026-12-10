import * as core from '../../../../core';

/**
 * Complete the sign-in using the local session issued to the same API key.
 */
export interface PublicPipedreamAccountSync {
  /** Provider-issued ID for the account authorized in this Connect session. */
  account_id: string;
  /** Optional Tremi display name for the verified connected account. */
  name: string;
  /** The session_id returned when the organization API key started Connect. */
  session_id: string;
}

/**
 * Cast schema for the PublicPipedreamAccountSync model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicPipedreamAccountSync = core.cast.identity<PublicPipedreamAccountSync>();

/**
 * Cast schema for mapping API responses to the PublicPipedreamAccountSync application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicPipedreamAccountSyncResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['account_id', 'name', 'session_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      account_id: raw['account_id'],
      name: raw['name'],
      session_id: raw['session_id'],
    };
  },
  ['account_id', 'name', 'session_id'],
);

/**
 * Cast schema for mapping the PublicPipedreamAccountSync application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicPipedreamAccountSyncRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { account_id: raw['account_id'], name: raw['name'], session_id: raw['session_id'] };
  },
  ['account_id', 'name', 'session_id'],
);
