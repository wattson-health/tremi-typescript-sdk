import * as core from '../../core';
import {
  CommunicationDeliveryStatusEnum,
  communicationDeliveryStatusEnum,
} from './CommunicationDeliveryStatusEnum';

/**
 * Persisted transport status for SMS and email attempts.
 */
export interface CommunicationDelivery {
  /** * `failed` - Failed
   * `completed` - Completed */
  status: CommunicationDeliveryStatusEnum;
  /** Documented numeric SMS provider failure code, when available. */
  failure_code?: string;
}

/**
 * Cast schema for the CommunicationDelivery model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationDelivery = core.cast.identity<CommunicationDelivery>();

/**
 * Cast schema for mapping API responses to the CommunicationDelivery application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationDeliveryResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['status', 'failure_code']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, status: raw['status'], failure_code: raw['failure_code'] };
  },
  ['status'],
);

/**
 * Cast schema for mapping the CommunicationDelivery application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationDeliveryRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { status: raw['status'], failure_code: raw['failure_code'] };
  },
  ['status'],
);
