import * as core from '../../core';
import {
  StrategyPromptObjectiveSchema as _StrategyPromptObjectiveSchema,
  strategyPromptObjectiveSchema,
  strategyPromptObjectiveSchemaRequest,
  strategyPromptObjectiveSchemaResponse,
} from './StrategyPromptObjectiveSchema';
import {
  DraftRetellObjective as _DraftRetellObjective,
  draftRetellObjective,
  draftRetellObjectiveRequest,
  draftRetellObjectiveResponse,
} from './DraftRetellObjective';
import {
  StrategyNumberAgentObjectiveSchema as _StrategyNumberAgentObjectiveSchema,
  strategyNumberAgentObjectiveSchema,
  strategyNumberAgentObjectiveSchemaRequest,
  strategyNumberAgentObjectiveSchemaResponse,
} from './StrategyNumberAgentObjectiveSchema';

/**
 * Cast schema for the DraftPerChannelObjectiveChat model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftPerChannelObjectiveChat = core.cast.identity<DraftPerChannelObjectiveChat>();

export type DraftPerChannelObjectiveChat =
  | DraftPerChannelObjectiveChat.Prompt
  | DraftPerChannelObjectiveChat.RetellAgent
  | DraftPerChannelObjectiveChat.NumberAgent;

export namespace DraftPerChannelObjectiveChat {
  export interface Prompt extends _StrategyPromptObjectiveSchema {
    type: 'prompt';
  }
  export interface RetellAgent extends _DraftRetellObjective {
    type: 'retell_agent';
  }
  export interface NumberAgent extends _StrategyNumberAgentObjectiveSchema {
    type: 'number_agent';
  }
}

export const draftPerChannelObjectiveChatResponse =
  core.cast.identity<DraftPerChannelObjectiveChat>();

export const draftPerChannelObjectiveChatRequest =
  core.cast.identity<DraftPerChannelObjectiveChat>();
