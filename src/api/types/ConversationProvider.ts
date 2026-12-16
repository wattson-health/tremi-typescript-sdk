import * as core from '../../core';
import {
  ConversationProviderTypeEnum,
  conversationProviderTypeEnum,
} from './ConversationProviderTypeEnum';
import { EventEnum, eventEnum } from './EventEnum';
import {
  ConversationProviderStatusEnum,
  conversationProviderStatusEnum,
} from './ConversationProviderStatusEnum';
import { DisconnectionReasonEnum, disconnectionReasonEnum } from './DisconnectionReasonEnum';
import {
  ConversationProviderAnalysis,
  conversationProviderAnalysis,
  conversationProviderAnalysisRequest,
  conversationProviderAnalysisResponse,
} from './ConversationProviderAnalysis';

/**
 * Provider lifecycle and evidence stored for the exact Call or Chat.
 */
export interface ConversationProvider {
  /** * `retell` - retell */
  type: ConversationProviderTypeEnum;
  /** * `call_started` - call_started
   * `call_ended` - call_ended
   * `call_analyzed` - call_analyzed
   * `chat_started` - chat_started
   * `chat_ended` - chat_ended
   * `chat_analyzed` - chat_analyzed */
  event: EventEnum;
  /** * `registered` - registered
   * `ongoing` - ongoing
   * `ended` - ended
   * `error` - error
   * `not_connected` - not_connected */
  status: ConversationProviderStatusEnum;
  /** Provider conversation start time, if captured. */
  started_at: string | null;
  /** Provider conversation end time, if captured. */
  ended_at: string | null;
  /** Duration in milliseconds, reported for calls and derived from valid chat start and end times. */
  duration_ms: number | null;
  /** Recorded reason a call disconnected. Null when unreported. This field is not a native condition.

* `user_hangup` - User hangup
* `agent_hangup` - Agent hangup
* `call_transfer` - Call transfer
* `voicemail_reached` - Voicemail reached
* `ivr_reached` - IVR reached
* `inactivity` - Inactivity
* `max_duration_reached` - Max duration reached
* `dial_busy` - Dial busy
* `dial_failed` - Dial failed
* `dial_no_answer` - Dial no answer
* `invalid_destination` - Invalid destination
* `telephony_provider_permission_denied` - Telephony provider permission denied
* `telephony_provider_unavailable` - Telephony provider unavailable
* `sip_routing_error` - Sip routing error
* `marked_as_spam` - Marked as spam
* `user_declined` - User declined
* `concurrency_limit_reached` - Concurrency limit reached
* `no_concurrency_fallback` - No concurrency fallback
* `no_valid_payment` - No valid payment
* `scam_detected` - Scam detected
* `error_llm_websocket_open` - Error llm websocket open
* `error_llm_websocket_lost_connection` - Error llm websocket lost connection
* `error_llm_websocket_runtime` - Error llm websocket runtime
* `error_llm_websocket_corrupt_payload` - Error llm websocket corrupt payload
* `error_no_audio_received` - Error no audio received
* `error_asr` - Error asr
* `error_retell` - Error retell
* `error_unknown` - Error unknown
* `error_user_not_joined` - Error user not joined
* `registered_call_timeout` - Registered call timeout */
  disconnection_reason?: DisconnectionReasonEnum | null;
  /** Provider timestamp for the end of a call transfer, when recorded. */
  transfer_ended_at?: string | null;
  /** Chat-only explicit provider response observation. Null when unreported or malformed. */
  has_human_response?: boolean | null;
  /** Allowed provider observations for the attempt, or null when none were reported. */
  analysis: ConversationProviderAnalysis | null;
}

/**
 * Cast schema for the ConversationProvider model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const conversationProvider = core.cast.identity<ConversationProvider>();

/**
 * Cast schema for mapping API responses to the ConversationProvider application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const conversationProviderResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'event',
      'status',
      'started_at',
      'ended_at',
      'duration_ms',
      'disconnection_reason',
      'transfer_ended_at',
      'has_human_response',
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
      type: raw['type'],
      event: raw['event'],
      status: raw['status'],
      started_at: raw['started_at'],
      ended_at: raw['ended_at'],
      duration_ms: raw['duration_ms'],
      disconnection_reason: raw['disconnection_reason'],
      transfer_ended_at: raw['transfer_ended_at'],
      has_human_response: raw['has_human_response'],
      analysis:
        raw['analysis'] == null
          ? raw['analysis']
          : conversationProviderAnalysisResponse.parse(raw['analysis']),
    };
  },
  ['type', 'event', 'status', 'started_at', 'ended_at', 'duration_ms', 'analysis'],
);

/**
 * Cast schema for mapping the ConversationProvider application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const conversationProviderRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      event: raw['event'],
      status: raw['status'],
      started_at: raw['started_at'],
      ended_at: raw['ended_at'],
      duration_ms: raw['duration_ms'],
      disconnection_reason: raw['disconnection_reason'],
      transfer_ended_at: raw['transfer_ended_at'],
      has_human_response: raw['has_human_response'],
      analysis:
        raw['analysis'] == null
          ? raw['analysis']
          : conversationProviderAnalysisRequest.parse(raw['analysis']),
    };
  },
  ['type', 'event', 'status', 'started_at', 'ended_at', 'duration_ms', 'analysis'],
);
