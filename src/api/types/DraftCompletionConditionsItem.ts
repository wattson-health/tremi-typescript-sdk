import * as core from '../../core';
import {
  StrategyCallAnsweredConditionSchema as _StrategyCallAnsweredConditionSchema,
  strategyCallAnsweredConditionSchema,
  strategyCallAnsweredConditionSchemaRequest,
  strategyCallAnsweredConditionSchemaResponse,
} from './StrategyCallAnsweredConditionSchema';
import {
  StrategySmsReplyReceivedConditionSchema as _StrategySmsReplyReceivedConditionSchema,
  strategySmsReplyReceivedConditionSchema,
  strategySmsReplyReceivedConditionSchemaRequest,
  strategySmsReplyReceivedConditionSchemaResponse,
} from './StrategySmsReplyReceivedConditionSchema';
import {
  StrategyReachedVoicemailConditionSchema as _StrategyReachedVoicemailConditionSchema,
  strategyReachedVoicemailConditionSchema,
  strategyReachedVoicemailConditionSchemaRequest,
  strategyReachedVoicemailConditionSchemaResponse,
} from './StrategyReachedVoicemailConditionSchema';
import {
  StrategyChatEndedConditionSchema as _StrategyChatEndedConditionSchema,
  strategyChatEndedConditionSchema,
  strategyChatEndedConditionSchemaRequest,
  strategyChatEndedConditionSchemaResponse,
} from './StrategyChatEndedConditionSchema';
import {
  StrategyUserRespondedConditionSchema as _StrategyUserRespondedConditionSchema,
  strategyUserRespondedConditionSchema,
  strategyUserRespondedConditionSchemaRequest,
  strategyUserRespondedConditionSchemaResponse,
} from './StrategyUserRespondedConditionSchema';
import {
  StrategyIncomingChatReceivedConditionSchema as _StrategyIncomingChatReceivedConditionSchema,
  strategyIncomingChatReceivedConditionSchema,
  strategyIncomingChatReceivedConditionSchemaRequest,
  strategyIncomingChatReceivedConditionSchemaResponse,
} from './StrategyIncomingChatReceivedConditionSchema';
import {
  StrategyIncomingCallReceivedConditionSchema as _StrategyIncomingCallReceivedConditionSchema,
  strategyIncomingCallReceivedConditionSchema,
  strategyIncomingCallReceivedConditionSchemaRequest,
  strategyIncomingCallReceivedConditionSchemaResponse,
} from './StrategyIncomingCallReceivedConditionSchema';
import {
  StrategyAnalysisParameterConditionSchema as _StrategyAnalysisParameterConditionSchema,
  strategyAnalysisParameterConditionSchema,
  strategyAnalysisParameterConditionSchemaRequest,
  strategyAnalysisParameterConditionSchemaResponse,
} from './StrategyAnalysisParameterConditionSchema';
import {
  DraftExternalEventCondition as _DraftExternalEventCondition,
  draftExternalEventCondition,
  draftExternalEventConditionRequest,
  draftExternalEventConditionResponse,
} from './DraftExternalEventCondition';

/**
 * Cast schema for the DraftCompletionConditionsItem model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionConditionsItem = core.cast.identity<DraftCompletionConditionsItem>();

export type DraftCompletionConditionsItem =
  | DraftCompletionConditionsItem.CallAnswered
  | DraftCompletionConditionsItem.SmsReplyReceived
  | DraftCompletionConditionsItem.ReachedVoicemail
  | DraftCompletionConditionsItem.ChatEnded
  | DraftCompletionConditionsItem.UserResponded
  | DraftCompletionConditionsItem.IncomingChatReceived
  | DraftCompletionConditionsItem.IncomingCallReceived
  | DraftCompletionConditionsItem.AnalysisParameter
  | DraftCompletionConditionsItem.ExternalEvent;

export namespace DraftCompletionConditionsItem {
  export interface CallAnswered extends _StrategyCallAnsweredConditionSchema {
    type: 'call_answered';
  }
  export interface SmsReplyReceived extends _StrategySmsReplyReceivedConditionSchema {
    type: 'sms_reply_received';
  }
  export interface ReachedVoicemail extends _StrategyReachedVoicemailConditionSchema {
    type: 'reached_voicemail';
  }
  export interface ChatEnded extends _StrategyChatEndedConditionSchema {
    type: 'chat_ended';
  }
  export interface UserResponded extends _StrategyUserRespondedConditionSchema {
    type: 'user_responded';
  }
  export interface IncomingChatReceived extends _StrategyIncomingChatReceivedConditionSchema {
    type: 'incoming_chat_received';
  }
  export interface IncomingCallReceived extends _StrategyIncomingCallReceivedConditionSchema {
    type: 'incoming_call_received';
  }
  export interface AnalysisParameter extends _StrategyAnalysisParameterConditionSchema {
    type: 'analysis_parameter';
  }
  export interface ExternalEvent extends _DraftExternalEventCondition {
    type: 'external_event';
  }
}

export const draftCompletionConditionsItemResponse =
  core.cast.identity<DraftCompletionConditionsItem>();

export const draftCompletionConditionsItemRequest =
  core.cast.identity<DraftCompletionConditionsItem>();
