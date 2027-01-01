import * as core from '../../core';
import { CommunicationChannelEnum, communicationChannelEnum } from './CommunicationChannelEnum';
import {
  PublicAutomationInput,
  publicAutomationInput,
  publicAutomationInputRequest,
  publicAutomationInputResponse,
} from './PublicAutomationInput';
import {
  TestMessageReview,
  testMessageReview,
  testMessageReviewRequest,
  testMessageReviewResponse,
} from './TestMessageReview';

/**
 * A saved step's input contract and optional rendered review.
 */
export interface PublicTestPreviewResult {
  /** Stable key to use for a test preview or send. */
  pursuit_step_key: string;
  /** One-based position in the saved workflow. */
  order: number;
  /** * `call` - Call
   * `chat` - Chat
   * `message` - Message
   * `email` - Email */
  channel: CommunicationChannelEnum;
  /** Fields used by this step in declaration order. Private defaults are applied by the server. */
  inputs: PublicAutomationInput[];
  /** The visible delivery details produced by the Communication bridge. */
  review?: TestMessageReview;
}

/**
 * Cast schema for the PublicTestPreviewResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicTestPreviewResult = core.cast.identity<PublicTestPreviewResult>();

/**
 * Cast schema for mapping API responses to the PublicTestPreviewResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicTestPreviewResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'pursuit_step_key',
      'order',
      'channel',
      'inputs',
      'review',
    ]);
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
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) =>
            v == null ? v : publicAutomationInputResponse.parse(v),
          )
        : (raw['inputs'] as any),
      review:
        raw['review'] == null ? raw['review'] : testMessageReviewResponse.parse(raw['review']),
    };
  },
  ['pursuit_step_key', 'order', 'channel', 'inputs'],
);

/**
 * Cast schema for mapping the PublicTestPreviewResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicTestPreviewResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      pursuit_step_key: raw['pursuit_step_key'],
      order: raw['order'],
      channel: raw['channel'],
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) =>
            v == null ? v : publicAutomationInputRequest.parse(v),
          )
        : (raw['inputs'] as any),
      review: raw['review'] == null ? raw['review'] : testMessageReviewRequest.parse(raw['review']),
    };
  },
  ['pursuit_step_key', 'order', 'channel', 'inputs'],
);
