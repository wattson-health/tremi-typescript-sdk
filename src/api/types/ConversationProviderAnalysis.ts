import * as core from '../../core';
import { UserSentimentEnum, userSentimentEnum } from './UserSentimentEnum';

/**
 * Allowlisted observations from Retell. These do not establish business success.
 */
export interface ConversationProviderAnalysis {
  /** Call-only provider voicemail observation. Null when missing or malformed. */
  in_voicemail?: boolean | null;
  /** Full provider-authored call summary, when stored and permitted. */
  call_summary?: string;
  /** Short call summary from the provider's custom analysis, when stored and permitted. */
  short_summary?: string;
  /** Very short call summary from the provider's custom analysis, when stored and permitted. */
  very_short_summary?: string;
  /** Provider-authored chat summary, when stored and permitted. */
  chat_summary?: string;
  /** Whether Retell assessed this call as successful. Null when unreported or malformed. */
  call_successful?: boolean | null;
  /** Whether Retell assessed this chat as successful. Null when unreported or malformed. */
  chat_successful?: boolean | null;
  /** * `Positive` - Positive
   * `Negative` - Negative
   * `Neutral` - Neutral
   * `Unknown` - Unknown */
  user_sentiment?: UserSentimentEnum;
}

/**
 * Cast schema for the ConversationProviderAnalysis model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const conversationProviderAnalysis = core.cast.identity<ConversationProviderAnalysis>();

/**
 * Cast schema for mapping API responses to the ConversationProviderAnalysis application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const conversationProviderAnalysisResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'in_voicemail',
    'call_summary',
    'short_summary',
    'very_short_summary',
    'chat_summary',
    'call_successful',
    'chat_successful',
    'user_sentiment',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    in_voicemail: raw['in_voicemail'],
    call_summary: raw['call_summary'],
    short_summary: raw['short_summary'],
    very_short_summary: raw['very_short_summary'],
    chat_summary: raw['chat_summary'],
    call_successful: raw['call_successful'],
    chat_successful: raw['chat_successful'],
    user_sentiment: raw['user_sentiment'],
  };
}, []);

/**
 * Cast schema for mapping the ConversationProviderAnalysis application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const conversationProviderAnalysisRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    in_voicemail: raw['in_voicemail'],
    call_summary: raw['call_summary'],
    short_summary: raw['short_summary'],
    very_short_summary: raw['very_short_summary'],
    chat_summary: raw['chat_summary'],
    call_successful: raw['call_successful'],
    chat_successful: raw['chat_successful'],
    user_sentiment: raw['user_sentiment'],
  };
}, []);
