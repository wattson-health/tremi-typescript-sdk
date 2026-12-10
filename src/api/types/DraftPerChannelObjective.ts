import * as core from '../../core';
import {
  DraftPerChannelObjectiveCall,
  draftPerChannelObjectiveCall,
  draftPerChannelObjectiveCallRequest,
  draftPerChannelObjectiveCallResponse,
} from './DraftPerChannelObjectiveCall';
import {
  DraftPerChannelObjectiveChat,
  draftPerChannelObjectiveChat,
  draftPerChannelObjectiveChatRequest,
  draftPerChannelObjectiveChatResponse,
} from './DraftPerChannelObjectiveChat';

/**
 * Keep Call and Chat setup independent.
 */
export interface DraftPerChannelObjective {
  /** Configuration used when the automation places or receives a phone call. */
  call?: DraftPerChannelObjectiveCall | null;
  /** Configuration used for an AI text conversation. */
  chat?: DraftPerChannelObjectiveChat | null;
}

export namespace DraftPerChannelObjective {
  export type Call = DraftPerChannelObjectiveCall;
  export type Chat = DraftPerChannelObjectiveChat;
}

/**
 * Cast schema for the DraftPerChannelObjective model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftPerChannelObjective = core.cast.identity<DraftPerChannelObjective>();

/**
 * Cast schema for mapping API responses to the DraftPerChannelObjective application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftPerChannelObjectiveResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['call', 'chat']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, call: raw['call'], chat: raw['chat'] };
}, []);

/**
 * Cast schema for mapping the DraftPerChannelObjective application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftPerChannelObjectiveRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { call: raw['call'], chat: raw['chat'] };
}, []);
