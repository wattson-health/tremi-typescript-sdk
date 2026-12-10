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
 * Cast schema for the DraftPerChannelObjectiveCall model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftPerChannelObjectiveCall = core.cast.identity<DraftPerChannelObjectiveCall>();

export type DraftPerChannelObjectiveCall =
  | DraftPerChannelObjectiveCall.Prompt
  | DraftPerChannelObjectiveCall.RetellAgent
  | DraftPerChannelObjectiveCall.NumberAgent;

export namespace DraftPerChannelObjectiveCall {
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

export const draftPerChannelObjectiveCallResponse =
  core.cast.identity<DraftPerChannelObjectiveCall>();

export const draftPerChannelObjectiveCallRequest =
  core.cast.identity<DraftPerChannelObjectiveCall>();
