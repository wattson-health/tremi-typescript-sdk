import * as core from '../../core';
import { CommunicationChannelEnum, communicationChannelEnum } from './CommunicationChannelEnum';

/**
 * Identify one saved communication without disclosing its configuration.
 */
export interface PublishedStep {
  /** Stable key to use for a test preview or send. */
  pursuit_step_key: string;
  /** One-based position in the saved workflow. */
  order: number;
  /** * `call` - Call
   * `chat` - Chat
   * `message` - Message
   * `email` - Email */
  channel: CommunicationChannelEnum;
}

/**
 * Cast schema for the PublishedStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publishedStep = core.cast.identity<PublishedStep>();

/**
 * Cast schema for mapping API responses to the PublishedStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publishedStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['pursuit_step_key', 'order', 'channel']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      pursuit_step_key: raw['pursuit_step_key'],
      order: raw['order'],
      channel: raw['channel'],
    };
  },
  ['pursuit_step_key', 'order', 'channel'],
);

/**
 * Cast schema for mapping the PublishedStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publishedStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      pursuit_step_key: raw['pursuit_step_key'],
      order: raw['order'],
      channel: raw['channel'],
    };
  },
  ['pursuit_step_key', 'order', 'channel'],
);
