import * as core from '../../core';

export interface PipedreamConnectTokenResult {
  /** Short-lived credential issued by Pipedream for the Connect authorization session. */
  token: string;
  /** Short-lived URL the account owner opens to authorize access. */
  connect_link_url: string;
  /** Time after which this link, session, or authorization can no longer be used. */
  expires_at: string;
  /** ID of the Connect session used to complete or check authorization. */
  session_id?: string;
}

/**
 * Cast schema for the PipedreamConnectTokenResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pipedreamConnectTokenResult = core.cast.identity<PipedreamConnectTokenResult>();

/**
 * Cast schema for mapping API responses to the PipedreamConnectTokenResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pipedreamConnectTokenResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'token',
      'connect_link_url',
      'expires_at',
      'session_id',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      token: raw['token'],
      connect_link_url: raw['connect_link_url'],
      expires_at: raw['expires_at'],
      session_id: raw['session_id'],
    };
  },
  ['token', 'connect_link_url', 'expires_at'],
);

/**
 * Cast schema for mapping the PipedreamConnectTokenResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pipedreamConnectTokenResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      token: raw['token'],
      connect_link_url: raw['connect_link_url'],
      expires_at: raw['expires_at'],
      session_id: raw['session_id'],
    };
  },
  ['token', 'connect_link_url', 'expires_at'],
);
