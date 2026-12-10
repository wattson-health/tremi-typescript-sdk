import * as core from '../../../../core';

/**
 * Select an optional provider app for a new connection.
 */
export interface PublicPipedreamConnectTokenRequest {
  /** Stable app identifier returned by the provider's app catalog. */
  app_key?: string;
}

/**
 * Cast schema for the PublicPipedreamConnectTokenRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicPipedreamConnectTokenRequest =
  core.cast.identity<PublicPipedreamConnectTokenRequest>();

/**
 * Cast schema for mapping API responses to the PublicPipedreamConnectTokenRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicPipedreamConnectTokenRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['app_key']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, app_key: raw['app_key'] };
}, []);

/**
 * Cast schema for mapping the PublicPipedreamConnectTokenRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicPipedreamConnectTokenRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { app_key: raw['app_key'] };
}, []);
