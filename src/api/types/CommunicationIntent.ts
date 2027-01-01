import * as core from '../../core';
import {
  CommunicationCaseChannelEnum,
  communicationCaseChannelEnum,
} from './CommunicationCaseChannelEnum';
import { EditC69Enum, editC69Enum } from './EditC69Enum';

/**
 * Describe the exact scope of a channel-specific edit.
 */
export interface CommunicationIntent {
  /** User's desired outcome for this operation. */
  goal: string;
  /** * `call` - call
   * `ai_chat` - ai_chat
   * `email` - email
   * `sms` - sms */
  channel: CommunicationCaseChannelEnum;
  /** * `add` - add
   * `refine` - refine
   * `replace` - replace */
  edit?: EditC69Enum;
  /** Keep an existing instruction-only call free of findings. */
  instruction_only?: boolean;
}

/**
 * Cast schema for the CommunicationIntent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const communicationIntent = core.cast.identity<CommunicationIntent>();

/**
 * Cast schema for mapping API responses to the CommunicationIntent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const communicationIntentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['goal', 'channel', 'edit', 'instruction_only']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      goal: raw['goal'],
      channel: raw['channel'],
      edit: raw['edit'],
      instruction_only: raw['instruction_only'],
    };
  },
  ['goal', 'channel'],
);

/**
 * Cast schema for mapping the CommunicationIntent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const communicationIntentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      goal: raw['goal'],
      channel: raw['channel'],
      edit: raw['edit'],
      instruction_only: raw['instruction_only'],
    };
  },
  ['goal', 'channel'],
);
