import * as core from '../../core';

export const DisconnectionReasonEnum = {
  UserHangup: 'user_hangup',
  AgentHangup: 'agent_hangup',
  CallTransfer: 'call_transfer',
  VoicemailReached: 'voicemail_reached',
  IvrReached: 'ivr_reached',
  Inactivity: 'inactivity',
  MaxDurationReached: 'max_duration_reached',
  DialBusy: 'dial_busy',
  DialFailed: 'dial_failed',
  DialNoAnswer: 'dial_no_answer',
  InvalidDestination: 'invalid_destination',
  TelephonyProviderPermissionDenied: 'telephony_provider_permission_denied',
  TelephonyProviderUnavailable: 'telephony_provider_unavailable',
  SipRoutingError: 'sip_routing_error',
  MarkedAsSpam: 'marked_as_spam',
  UserDeclined: 'user_declined',
  ConcurrencyLimitReached: 'concurrency_limit_reached',
  NoConcurrencyFallback: 'no_concurrency_fallback',
  NoValidPayment: 'no_valid_payment',
  ScamDetected: 'scam_detected',
  ErrorLlmWebsocketOpen: 'error_llm_websocket_open',
  ErrorLlmWebsocketLostConnection: 'error_llm_websocket_lost_connection',
  ErrorLlmWebsocketRuntime: 'error_llm_websocket_runtime',
  ErrorLlmWebsocketCorruptPayload: 'error_llm_websocket_corrupt_payload',
  ErrorNoAudioReceived: 'error_no_audio_received',
  ErrorAsr: 'error_asr',
  ErrorRetell: 'error_retell',
  ErrorUnknown: 'error_unknown',
  ErrorUserNotJoined: 'error_user_not_joined',
  RegisteredCallTimeout: 'registered_call_timeout',
} as const;

export type DisconnectionReasonEnum =
  (typeof DisconnectionReasonEnum)[keyof typeof DisconnectionReasonEnum];

export const disconnectionReasonEnum = core.cast.identity<DisconnectionReasonEnum>();
