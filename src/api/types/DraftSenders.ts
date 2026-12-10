import * as core from '../../core';
import {
  DraftSendersCallPhoneNumberId,
  draftSendersCallPhoneNumberId,
  draftSendersCallPhoneNumberIdRequest,
  draftSendersCallPhoneNumberIdResponse,
} from './DraftSendersCallPhoneNumberId';
import {
  DraftSendersMessagePhoneNumberId,
  draftSendersMessagePhoneNumberId,
  draftSendersMessagePhoneNumberIdRequest,
  draftSendersMessagePhoneNumberIdResponse,
} from './DraftSendersMessagePhoneNumberId';
import {
  DraftSendersMessageTransport,
  draftSendersMessageTransport,
  draftSendersMessageTransportRequest,
  draftSendersMessageTransportResponse,
} from './DraftSendersMessageTransport';
import {
  DraftSendersChatPhoneNumberId,
  draftSendersChatPhoneNumberId,
  draftSendersChatPhoneNumberIdRequest,
  draftSendersChatPhoneNumberIdResponse,
} from './DraftSendersChatPhoneNumberId';
import {
  DraftSendersEmailId,
  draftSendersEmailId,
  draftSendersEmailIdRequest,
  draftSendersEmailIdResponse,
} from './DraftSendersEmailId';

/**
 * Allow unfinished sender selections without falling back to another account.
 */
export interface DraftSenders {
  /** ID of the phone number used for voice calls. */
  call_phone_number_id?: DraftSendersCallPhoneNumberId | null;
  /** ID of the phone number used to send SMS. */
  message_phone_number_id?: DraftSendersMessagePhoneNumberId | null;
  /** Provider and channel settings used to send SMS. */
  message_transport?: DraftSendersMessageTransport | null;
  /** ID of the phone number available for AI text conversations. */
  chat_phone_number_id?: DraftSendersChatPhoneNumberId | null;
  /** ID of the verified email address selected for sending. */
  email_id?: DraftSendersEmailId | null;
}

export namespace DraftSenders {
  export type CallPhoneNumberId = DraftSendersCallPhoneNumberId;
  export type MessagePhoneNumberId = DraftSendersMessagePhoneNumberId;
  export type MessageTransport = DraftSendersMessageTransport;
  export type ChatPhoneNumberId = DraftSendersChatPhoneNumberId;
  export type EmailId = DraftSendersEmailId;
}

/**
 * Cast schema for the DraftSenders model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftSenders = core.cast.identity<DraftSenders>();

/**
 * Cast schema for mapping API responses to the DraftSenders application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftSendersResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'call_phone_number_id',
    'message_phone_number_id',
    'message_transport',
    'chat_phone_number_id',
    'email_id',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    call_phone_number_id: raw['call_phone_number_id'],
    message_phone_number_id: raw['message_phone_number_id'],
    message_transport: raw['message_transport'],
    chat_phone_number_id: raw['chat_phone_number_id'],
    email_id: raw['email_id'],
  };
}, []);

/**
 * Cast schema for mapping the DraftSenders application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftSendersRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    call_phone_number_id: raw['call_phone_number_id'],
    message_phone_number_id: raw['message_phone_number_id'],
    message_transport: raw['message_transport'],
    chat_phone_number_id: raw['chat_phone_number_id'],
    email_id: raw['email_id'],
  };
}, []);
