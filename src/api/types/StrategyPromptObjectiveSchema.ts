import * as core from '../../core';
import {
  StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem,
  strategyPromptObjectiveSchemaPostCallAnalysisVariablesItem,
  strategyPromptObjectiveSchemaPostCallAnalysisVariablesItemRequest,
  strategyPromptObjectiveSchemaPostCallAnalysisVariablesItemResponse,
} from './StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem';
import { StrategyPromptObjectiveSchemaPostCallAnalysisVariables } from './StrategyPromptObjectiveSchemaPostCallAnalysisVariables';

/**
 * Describe an objective using a complete, interpolatable prompt.

This variant is intended for Tremi's configurable base Retell agent. Tokens
reference declared inputs, channel step variables, or the reserved
``wattson_system_workflow_detail_url`` supplied at dispatch time.

Fields:
  type: Discriminator identifying a prompt-backed objective.
  prompt: Full objective prompt supplied to the agent at runtime.
  voicemail_prompt: Optional call-only instructions, rendered per managed call.
    Blank text preserves the existing agent behavior.
  post_call_analysis_variables: Managed extraction definitions for Calls and
    Chats. The legacy wire name is retained for compatibility.
 */
export interface StrategyPromptObjectiveSchema {
  /** Instructions used to guide the agent or obtain a value. */
  prompt?: string;
  /** Instructions used when a voice call reaches voicemail. */
  voicemail_prompt?: string;
  /** Fields the agent should capture from the conversation for analysis. */
  post_call_analysis_variables?: StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem[];
}

export namespace StrategyPromptObjectiveSchema {
  export type PostCallAnalysisVariables = StrategyPromptObjectiveSchemaPostCallAnalysisVariables;
  export namespace PostCallAnalysisVariables {
    export type Item = StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem;
  }
}

/**
 * Cast schema for the StrategyPromptObjectiveSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyPromptObjectiveSchema = core.cast.identity<StrategyPromptObjectiveSchema>();

/**
 * Cast schema for mapping API responses to the StrategyPromptObjectiveSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyPromptObjectiveSchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'prompt',
    'voicemail_prompt',
    'post_call_analysis_variables',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    prompt: raw['prompt'],
    voicemail_prompt: raw['voicemail_prompt'],
    post_call_analysis_variables: raw['post_call_analysis_variables'],
  };
}, []);

/**
 * Cast schema for mapping the StrategyPromptObjectiveSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyPromptObjectiveSchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    prompt: raw['prompt'],
    voicemail_prompt: raw['voicemail_prompt'],
    post_call_analysis_variables: raw['post_call_analysis_variables'],
  };
}, []);
