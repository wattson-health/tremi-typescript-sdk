import * as core from '../../core';
import {
  StrategyMessagePursuitStepSchema as _StrategyMessagePursuitStepSchema,
  strategyMessagePursuitStepSchema,
  strategyMessagePursuitStepSchemaRequest,
  strategyMessagePursuitStepSchemaResponse,
} from './StrategyMessagePursuitStepSchema';
import {
  StrategyEmailPursuitStepSchema as _StrategyEmailPursuitStepSchema,
  strategyEmailPursuitStepSchema,
  strategyEmailPursuitStepSchemaRequest,
  strategyEmailPursuitStepSchemaResponse,
} from './StrategyEmailPursuitStepSchema';
import {
  StrategyCallPursuitStepSchema as _StrategyCallPursuitStepSchema,
  strategyCallPursuitStepSchema,
  strategyCallPursuitStepSchemaRequest,
  strategyCallPursuitStepSchemaResponse,
} from './StrategyCallPursuitStepSchema';
import {
  StrategyChatPursuitStepSchema as _StrategyChatPursuitStepSchema,
  strategyChatPursuitStepSchema,
  strategyChatPursuitStepSchemaRequest,
  strategyChatPursuitStepSchemaResponse,
} from './StrategyChatPursuitStepSchema';

/**
 * Cast schema for the DraftPursuitStepsItem model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftPursuitStepsItem = core.cast.identity<DraftPursuitStepsItem>();

export type DraftPursuitStepsItem =
  | DraftPursuitStepsItem.Message
  | DraftPursuitStepsItem.Email
  | DraftPursuitStepsItem.Call
  | DraftPursuitStepsItem.Chat;

export namespace DraftPursuitStepsItem {
  export interface Message extends _StrategyMessagePursuitStepSchema {
    channel: 'message';
  }
  export interface Email extends _StrategyEmailPursuitStepSchema {
    channel: 'email';
  }
  export interface Call extends _StrategyCallPursuitStepSchema {
    channel: 'call';
  }
  export interface Chat extends _StrategyChatPursuitStepSchema {
    channel: 'chat';
  }
}

export const draftPursuitStepsItemResponse = core.cast.identity<DraftPursuitStepsItem>();

export const draftPursuitStepsItemRequest = core.cast.identity<DraftPursuitStepsItem>();
