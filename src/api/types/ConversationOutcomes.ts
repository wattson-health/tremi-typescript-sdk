import * as core from '../../core';

/**
 * Per-attempt outcomes computed by the same rules as automation execution.
 */
export interface ConversationOutcomes {
  /** Whether Tremi classified this terminal call as answered. Voicemail can also be true. This result does not establish human participation. */
  call_answered?: boolean;
  /** The terminal call had a voicemail disconnection or explicit provider voicemail observation. */
  reached_voicemail?: boolean;
  /** The chat reached a terminal event and status. Human participation is a separate outcome. */
  chat_ended?: boolean;
  /** Explicit human-response flag from a terminal chat. Null if missing, malformed or not yet terminal. */
  user_responded?: boolean | null;
}

/**
 * Cast schema for the ConversationOutcomes model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const conversationOutcomes = core.cast.identity<ConversationOutcomes>();

/**
 * Cast schema for mapping API responses to the ConversationOutcomes application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const conversationOutcomesResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'call_answered',
    'reached_voicemail',
    'chat_ended',
    'user_responded',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    call_answered: raw['call_answered'],
    reached_voicemail: raw['reached_voicemail'],
    chat_ended: raw['chat_ended'],
    user_responded: raw['user_responded'],
  };
}, []);

/**
 * Cast schema for mapping the ConversationOutcomes application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const conversationOutcomesRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    call_answered: raw['call_answered'],
    reached_voicemail: raw['reached_voicemail'],
    chat_ended: raw['chat_ended'],
    user_responded: raw['user_responded'],
  };
}, []);
