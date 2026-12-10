import * as core from '../../core';

/**
 * The rendered SMS body persisted for this attempt.
 */
export interface MessageContent {
  /** Text body delivered or prepared for this message. */
  body: string;
}

/**
 * Cast schema for the MessageContent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const messageContent = core.cast.identity<MessageContent>();

/**
 * Cast schema for mapping API responses to the MessageContent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const messageContentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['body']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, body: raw['body'] };
  },
  ['body'],
);

/**
 * Cast schema for mapping the MessageContent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const messageContentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { body: raw['body'] };
  },
  ['body'],
);
