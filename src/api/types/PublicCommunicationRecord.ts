import * as core from '../../core';
import {
  CommunicationRecordStatusEnum,
  communicationRecordStatusEnum,
} from './CommunicationRecordStatusEnum';
import { CommunicationChannelEnum, communicationChannelEnum } from './CommunicationChannelEnum';
import { DirectionEnum, directionEnum } from './DirectionEnum';
import {
  CommunicationRecordContent,
  communicationRecordContent,
  communicationRecordContentRequest,
  communicationRecordContentResponse,
} from './CommunicationRecordContent';
import {
  ConversationProvider,
  conversationProvider,
  conversationProviderRequest,
  conversationProviderResponse,
} from './ConversationProvider';
import {
  ConversationOutcomes,
  conversationOutcomes,
  conversationOutcomesRequest,
  conversationOutcomesResponse,
} from './ConversationOutcomes';
import {
  CommunicationDelivery,
  communicationDelivery,
  communicationDeliveryRequest,
  communicationDeliveryResponse,
} from './CommunicationDelivery';
import {
  CommunicationAnalysisReference,
  communicationAnalysisReference,
  communicationAnalysisReferenceRequest,
  communicationAnalysisReferenceResponse,
} from './CommunicationAnalysisReference';

/**
 * Present only captured evidence from the exact organization-owned attempt.
 */
export interface PublicCommunicationRecord {
  /** One-based number of this communication attempt within its dispatch. */
  attempt_number: number;
  /** * `throttled` - Throttled
   * `in_progress` - In Progress
   * `completed` - Completed
   * `failed` - Failed */
  status: CommunicationRecordStatusEnum;
  /** Time Tremi first saved this record. */
  created_at: string;
  /** Time execution actually began, when work has started. */
  started_at: string | null;
  /** Time execution of this attempt ended, when recorded. */
  finished_at: string | null;
  /** UUID of this individual communication attempt. Use it to read the transcript or message content for that attempt. */
  communication_record_id: string;
  /** Point to this attempt even when a later retry exists. */
  communication_record_url?: string;
  /** * `call` - Call
   * `chat` - Chat
   * `message` - Message
   * `email` - Email */
  channel: CommunicationChannelEnum;
  /** * `inbound` - Inbound
   * `outbound` - Outbound */
  direction: DirectionEnum;
  /** Permitted evidence for this attempt. Calls and chats can return structured dialogue, and calls can return a recording on request. Messages and emails retain their rendered bodies. Null when no permitted evidence is available. */
  content?: CommunicationRecordContent | null;
  /** Selected lifecycle and analysis observations from this attempt's Call or Chat provider. Null for other channels or when no owned artifact is available. */
  provider?: ConversationProvider | null;
  /** Tremi's automation outcomes for this exact Call or Chat attempt. Null when no applicable artifact is available. */
  outcomes?: ConversationOutcomes | null;
  /** Persisted SMS or email transport status and available safe failure information. Null for voice calls, two-way chats and missing artifacts. */
  delivery?: CommunicationDelivery | null;
  /** Reference to this attempt's authoritative result in run analysis, including later corrections. Null when no owned result is available. */
  analysis?: CommunicationAnalysisReference | null;
}

/**
 * Cast schema for the PublicCommunicationRecord model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicCommunicationRecord = core.cast.identity<PublicCommunicationRecord>();

/**
 * Cast schema for mapping API responses to the PublicCommunicationRecord application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicCommunicationRecordResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'attempt_number',
      'status',
      'created_at',
      'started_at',
      'finished_at',
      'communication_record_id',
      'communication_record_url',
      'channel',
      'direction',
      'content',
      'provider',
      'outcomes',
      'delivery',
      'analysis',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      attempt_number: raw['attempt_number'],
      status: raw['status'],
      created_at: raw['created_at'],
      started_at: raw['started_at'],
      finished_at: raw['finished_at'],
      communication_record_id: raw['communication_record_id'],
      communication_record_url: raw['communication_record_url'],
      channel: raw['channel'],
      direction: raw['direction'],
      content: raw['content'],
      provider:
        raw['provider'] == null
          ? raw['provider']
          : conversationProviderResponse.parse(raw['provider']),
      outcomes:
        raw['outcomes'] == null
          ? raw['outcomes']
          : conversationOutcomesResponse.parse(raw['outcomes']),
      delivery:
        raw['delivery'] == null
          ? raw['delivery']
          : communicationDeliveryResponse.parse(raw['delivery']),
      analysis:
        raw['analysis'] == null
          ? raw['analysis']
          : communicationAnalysisReferenceResponse.parse(raw['analysis']),
    };
  },
  [
    'attempt_number',
    'status',
    'created_at',
    'started_at',
    'finished_at',
    'communication_record_id',
    'channel',
    'direction',
  ],
);

/**
 * Cast schema for mapping the PublicCommunicationRecord application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicCommunicationRecordRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      attempt_number: raw['attempt_number'],
      status: raw['status'],
      created_at: raw['created_at'],
      started_at: raw['started_at'],
      finished_at: raw['finished_at'],
      communication_record_id: raw['communication_record_id'],
      communication_record_url: raw['communication_record_url'],
      channel: raw['channel'],
      direction: raw['direction'],
      content: raw['content'],
      provider:
        raw['provider'] == null
          ? raw['provider']
          : conversationProviderRequest.parse(raw['provider']),
      outcomes:
        raw['outcomes'] == null
          ? raw['outcomes']
          : conversationOutcomesRequest.parse(raw['outcomes']),
      delivery:
        raw['delivery'] == null
          ? raw['delivery']
          : communicationDeliveryRequest.parse(raw['delivery']),
      analysis:
        raw['analysis'] == null
          ? raw['analysis']
          : communicationAnalysisReferenceRequest.parse(raw['analysis']),
    };
  },
  [
    'attempt_number',
    'status',
    'created_at',
    'started_at',
    'finished_at',
    'communication_record_id',
    'channel',
    'direction',
  ],
);
