import * as core from '../../core';
import { SmsStepChannel, smsStepChannel } from './SmsStepChannel';
import { NewInput, newInput, newInputRequest, newInputResponse } from './NewInput';

/**
 * Editable text for one SMS step.
 */
export interface SmsStep {
  /** SMS channel. */
  channel: 'sms';
  /** Reusable message body. */
  body: string;
  /** Additional approved placeholders. */
  inputs: NewInput[];
}

export namespace SmsStep {
  export type Channel = SmsStepChannel;
  export const Channel = SmsStepChannel;
}

/**
 * Cast schema for the SmsStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const smsStep = core.cast.identity<SmsStep>();

/**
 * Cast schema for mapping API responses to the SmsStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const smsStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['channel', 'body', 'inputs']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      channel: raw['channel'],
      body: raw['body'],
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) => (v == null ? v : newInputResponse.parse(v)))
        : (raw['inputs'] as any),
    };
  },
  ['channel', 'body', 'inputs'],
);

/**
 * Cast schema for mapping the SmsStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const smsStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      channel: raw['channel'],
      body: raw['body'],
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) => (v == null ? v : newInputRequest.parse(v)))
        : (raw['inputs'] as any),
    };
  },
  ['channel', 'body', 'inputs'],
);
