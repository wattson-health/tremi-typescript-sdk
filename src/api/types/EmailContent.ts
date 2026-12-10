import * as core from '../../core';

/**
 * Persisted subject and body variants for this email attempt.
 */
export interface EmailContent {
  /** Subject line of the rendered email. */
  subject: string;
  /** Plain-text rendition of the captured email. */
  text_body: string;
  /** HTML rendition of the captured email. Treat it as message content. */
  html_body: string;
}

/**
 * Cast schema for the EmailContent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const emailContent = core.cast.identity<EmailContent>();

/**
 * Cast schema for mapping API responses to the EmailContent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const emailContentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['subject', 'text_body', 'html_body']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      subject: raw['subject'],
      text_body: raw['text_body'],
      html_body: raw['html_body'],
    };
  },
  ['subject', 'text_body', 'html_body'],
);

/**
 * Cast schema for mapping the EmailContent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const emailContentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { subject: raw['subject'], text_body: raw['text_body'], html_body: raw['html_body'] };
  },
  ['subject', 'text_body', 'html_body'],
);
