import * as core from '../../core';
import { EmailStepChannel, emailStepChannel } from './EmailStepChannel';
import { NewInput, newInput, newInputRequest, newInputResponse } from './NewInput';

/**
 * Editable subject and text for one email step.
 */
export interface EmailStep {
  /** Email channel. */
  channel: 'email';
  /** Reusable subject. */
  subject: string;
  /** Reusable message body. */
  body: string;
  /** Additional approved placeholders. */
  inputs: NewInput[];
}

export namespace EmailStep {
  export type Channel = EmailStepChannel;
  export const Channel = EmailStepChannel;
}

/**
 * Cast schema for the EmailStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const emailStep = core.cast.identity<EmailStep>();

/**
 * Cast schema for mapping API responses to the EmailStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const emailStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['channel', 'subject', 'body', 'inputs']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      channel: raw['channel'],
      subject: raw['subject'],
      body: raw['body'],
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) => (v == null ? v : newInputResponse.parse(v)))
        : (raw['inputs'] as any),
    };
  },
  ['channel', 'subject', 'body', 'inputs'],
);

/**
 * Cast schema for mapping the EmailStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const emailStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      channel: raw['channel'],
      subject: raw['subject'],
      body: raw['body'],
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) => (v == null ? v : newInputRequest.parse(v)))
        : (raw['inputs'] as any),
    };
  },
  ['channel', 'subject', 'body', 'inputs'],
);
