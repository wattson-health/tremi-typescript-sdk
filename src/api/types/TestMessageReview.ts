import * as core from '../../core';

/**
 * The visible delivery details produced by the Communication bridge.
 */
export interface TestMessageReview {
  /** Resolved sending phone number or email address. */
  sender: string;
  /** Normalized recipient phone number or email address. */
  to: string;
  /** Deduplicated email copies excluding To. Empty for other channels. */
  cc: string[];
  /** Rendered email subject. Empty for other channels. */
  subject: string;
  /** Rendered SMS or email body or available call or chat instructions. Empty when the external agent owns the instructions. */
  content: string;
  /** Confirmation value for this specific review. Pass it as expected_preview_digest when sending. */
  digest: string;
}

/**
 * Cast schema for the TestMessageReview model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const testMessageReview = core.cast.identity<TestMessageReview>();

/**
 * Cast schema for mapping API responses to the TestMessageReview application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const testMessageReviewResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['sender', 'to', 'cc', 'subject', 'content', 'digest']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      sender: raw['sender'],
      to: raw['to'],
      cc: raw['cc'],
      subject: raw['subject'],
      content: raw['content'],
      digest: raw['digest'],
    };
  },
  ['sender', 'to', 'cc', 'subject', 'content', 'digest'],
);

/**
 * Cast schema for mapping the TestMessageReview application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const testMessageReviewRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      sender: raw['sender'],
      to: raw['to'],
      cc: raw['cc'],
      subject: raw['subject'],
      content: raw['content'],
      digest: raw['digest'],
    };
  },
  ['sender', 'to', 'cc', 'subject', 'content', 'digest'],
);
