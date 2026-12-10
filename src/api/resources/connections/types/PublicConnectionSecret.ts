import * as core from '../../../../core';
import { PublicConnectionSecret } from '../client/requests/PublicConnectionSecret';

/**
 * Accept repeatable replacement without retaining a credential hint.
 */
export type { PublicConnectionSecret };

/**
 * Cast schema for the PublicConnectionSecret model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicConnectionSecret = core.cast.identity<PublicConnectionSecret>();

/**
 * Cast schema for mapping API responses to the PublicConnectionSecret application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicConnectionSecretResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['secret']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, secret: raw['secret'] };
  },
  ['secret'],
);

/**
 * Cast schema for mapping the PublicConnectionSecret application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicConnectionSecretRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { secret: raw['secret'] };
  },
  ['secret'],
);
