import * as core from '../../core';
import { BodyFormatEnum, bodyFormatEnum } from './BodyFormatEnum';
import {
  DraftHttpOptionsConnectionId,
  draftHttpOptionsConnectionId,
  draftHttpOptionsConnectionIdRequest,
  draftHttpOptionsConnectionIdResponse,
} from './DraftHttpOptionsConnectionId';

/**
 * Keep a recipe's HTTP credential selection explicit until account setup.
 */
export interface DraftHttpOptions {
  body_format?: BodyFormatEnum;
  /** UUID of the saved provider connection that authorizes this operation. */
  connection_id?: DraftHttpOptionsConnectionId | null;
  /** HTTP response status codes or ranges that count as a successful action. */
  success_codes?: string;
  /** HTTP header name used to forward a stable request key to the destination. */
  idempotency_header?: string;
}

export namespace DraftHttpOptions {
  export type ConnectionId = DraftHttpOptionsConnectionId;
}

/**
 * Cast schema for the DraftHttpOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftHttpOptions = core.cast.identity<DraftHttpOptions>();

/**
 * Cast schema for mapping API responses to the DraftHttpOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftHttpOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'body_format',
    'connection_id',
    'success_codes',
    'idempotency_header',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    body_format: raw['body_format'],
    connection_id: raw['connection_id'],
    success_codes: raw['success_codes'],
    idempotency_header: raw['idempotency_header'],
  };
}, []);

/**
 * Cast schema for mapping the DraftHttpOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftHttpOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    body_format: raw['body_format'],
    connection_id: raw['connection_id'],
    success_codes: raw['success_codes'],
    idempotency_header: raw['idempotency_header'],
  };
}, []);
