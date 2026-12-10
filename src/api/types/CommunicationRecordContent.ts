import * as core from '../../core';
import {
  TranscriptContent,
  transcriptContent,
  transcriptContentRequest,
  transcriptContentResponse,
} from './TranscriptContent';
import {
  MessageContent,
  messageContent,
  messageContentRequest,
  messageContentResponse,
} from './MessageContent';
import {
  EmailContent,
  emailContent,
  emailContentRequest,
  emailContentResponse,
} from './EmailContent';

/**
 * Cast schema for the CommunicationRecordContent model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const communicationRecordContent = core.cast.identity<CommunicationRecordContent>();

export type CommunicationRecordContent = TranscriptContent | MessageContent | EmailContent;

export const communicationRecordContentResponse = core.cast.identity<CommunicationRecordContent>();

export const communicationRecordContentRequest = core.cast.identity<CommunicationRecordContent>();
