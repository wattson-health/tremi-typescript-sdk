import * as core from '../../core';
import {
  PipedreamConnectSessionStatusStatusEnum,
  pipedreamConnectSessionStatusStatusEnum,
} from './PipedreamConnectSessionStatusStatusEnum';
import {
  PublicConnection,
  publicConnection,
  publicConnectionRequest,
  publicConnectionResponse,
} from './PublicConnection';

/**
 * Report a hosted sign-in's progress and its authorized connection.
 */
export interface PipedreamConnectSessionStatus {
  /** * `pending` - pending
   * `connected` - connected */
  status: PipedreamConnectSessionStatusStatusEnum;
  /** ID or summary of the organization account used for this capability. */
  connection: PublicConnection | null;
}

/**
 * Cast schema for the PipedreamConnectSessionStatus model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pipedreamConnectSessionStatus = core.cast.identity<PipedreamConnectSessionStatus>();

/**
 * Cast schema for mapping API responses to the PipedreamConnectSessionStatus application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pipedreamConnectSessionStatusResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['status', 'connection']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      status: raw['status'],
      connection:
        raw['connection'] == null
          ? raw['connection']
          : publicConnectionResponse.parse(raw['connection']),
    };
  },
  ['status', 'connection'],
);

/**
 * Cast schema for mapping the PipedreamConnectSessionStatus application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pipedreamConnectSessionStatusRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      status: raw['status'],
      connection:
        raw['connection'] == null
          ? raw['connection']
          : publicConnectionRequest.parse(raw['connection']),
    };
  },
  ['status', 'connection'],
);
