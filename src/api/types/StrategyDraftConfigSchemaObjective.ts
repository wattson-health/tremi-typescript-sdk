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
import {
  DraftPerChannelObjective as _DraftPerChannelObjective,
  draftPerChannelObjective,
  draftPerChannelObjectiveRequest,
  draftPerChannelObjectiveResponse,
} from './DraftPerChannelObjective';

/**
 * Cast schema for the StrategyDraftConfigSchemaObjective model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const strategyDraftConfigSchemaObjective =
  core.cast.identity<StrategyDraftConfigSchemaObjective>();

export type StrategyDraftConfigSchemaObjective =
  | StrategyDraftConfigSchemaObjective.Prompt
  | StrategyDraftConfigSchemaObjective.RetellAgent
  | StrategyDraftConfigSchemaObjective.NumberAgent
  | StrategyDraftConfigSchemaObjective.PerChannel;

export namespace StrategyDraftConfigSchemaObjective {
  export interface Prompt extends _StrategyPromptObjectiveSchema {
    type: 'prompt';
  }
  export interface RetellAgent extends _DraftRetellObjective {
    type: 'retell_agent';
  }
  export interface NumberAgent extends _StrategyNumberAgentObjectiveSchema {
    type: 'number_agent';
  }
  export interface PerChannel extends _DraftPerChannelObjective {
    type: 'per_channel';
  }
}

export const strategyDraftConfigSchemaObjectiveResponse =
  core.cast.identity<StrategyDraftConfigSchemaObjective>();

export const strategyDraftConfigSchemaObjectiveRequest =
  core.cast.identity<StrategyDraftConfigSchemaObjective>();
