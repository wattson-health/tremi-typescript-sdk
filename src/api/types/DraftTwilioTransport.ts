import * as core from '../../core';
import {
  DraftTwilioTransportConnectionId,
  draftTwilioTransportConnectionId,
  draftTwilioTransportConnectionIdRequest,
  draftTwilioTransportConnectionIdResponse,
} from './DraftTwilioTransportConnectionId';

/**
 * Retain an explicit Twilio selection while its account needs setup.
 */
export interface DraftTwilioTransport {
  /** UUID of the saved provider connection that authorizes this operation. */
  connection_id: DraftTwilioTransportConnectionId;
}

export namespace DraftTwilioTransport {
  export type ConnectionId = DraftTwilioTransportConnectionId;
}

/**
 * Cast schema for the DraftTwilioTransport model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftTwilioTransport = core.cast.identity<DraftTwilioTransport>();

/**
 * Cast schema for mapping API responses to the DraftTwilioTransport application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftTwilioTransportResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['connection_id']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, connection_id: raw['connection_id'] };
  },
  ['connection_id'],
);

/**
 * Cast schema for mapping the DraftTwilioTransport application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftTwilioTransportRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { connection_id: raw['connection_id'] };
  },
  ['connection_id'],
);
