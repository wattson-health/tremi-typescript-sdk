import * as core from '../../core';
import {
  StrategyCallAnsweredConditionSchema as _StrategyCallAnsweredConditionSchema,
  strategyCallAnsweredConditionSchema,
  strategyCallAnsweredConditionSchemaRequest,
  strategyCallAnsweredConditionSchemaResponse,
} from './StrategyCallAnsweredConditionSchema';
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
  | DraftCompletionConditionsItem.ReachedVoicemail
  | DraftCompletionConditionsItem.ChatEnded
  | DraftCompletionConditionsItem.UserResponded
  | DraftCompletionConditionsItem.AnalysisParameter
  | DraftCompletionConditionsItem.ExternalEvent;

export namespace DraftCompletionConditionsItem {
  export interface CallAnswered extends _StrategyCallAnsweredConditionSchema {
    type: 'call_answered';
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
