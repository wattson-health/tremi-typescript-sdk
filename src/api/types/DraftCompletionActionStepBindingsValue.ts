import * as core from '../../core';
import {
  StrategyRunInputActionValueSourceSchema as _StrategyRunInputActionValueSourceSchema,
  strategyRunInputActionValueSourceSchema,
  strategyRunInputActionValueSourceSchemaRequest,
  strategyRunInputActionValueSourceSchemaResponse,
} from './StrategyRunInputActionValueSourceSchema';
import {
  StrategyWorkflowDetailUrlActionValueSourceSchema as _StrategyWorkflowDetailUrlActionValueSourceSchema,
  strategyWorkflowDetailUrlActionValueSourceSchema,
  strategyWorkflowDetailUrlActionValueSourceSchemaRequest,
  strategyWorkflowDetailUrlActionValueSourceSchemaResponse,
} from './StrategyWorkflowDetailUrlActionValueSourceSchema';
import {
  StrategyWorkflowContextValueSourceSchema as _StrategyWorkflowContextValueSourceSchema,
  strategyWorkflowContextValueSourceSchema,
  strategyWorkflowContextValueSourceSchemaRequest,
  strategyWorkflowContextValueSourceSchemaResponse,
} from './StrategyWorkflowContextValueSourceSchema';
import {
  StrategyAnalysisParameterActionValueSourceSchema as _StrategyAnalysisParameterActionValueSourceSchema,
  strategyAnalysisParameterActionValueSourceSchema,
  strategyAnalysisParameterActionValueSourceSchemaRequest,
  strategyAnalysisParameterActionValueSourceSchemaResponse,
} from './StrategyAnalysisParameterActionValueSourceSchema';
import {
  StrategyMergedAnalysisParameterActionValueSourceSchema as _StrategyMergedAnalysisParameterActionValueSourceSchema,
  strategyMergedAnalysisParameterActionValueSourceSchema,
  strategyMergedAnalysisParameterActionValueSourceSchemaRequest,
  strategyMergedAnalysisParameterActionValueSourceSchemaResponse,
} from './StrategyMergedAnalysisParameterActionValueSourceSchema';
import {
  StrategyComputedParameterActionValueSourceSchema as _StrategyComputedParameterActionValueSourceSchema,
  strategyComputedParameterActionValueSourceSchema,
  strategyComputedParameterActionValueSourceSchemaRequest,
  strategyComputedParameterActionValueSourceSchemaResponse,
} from './StrategyComputedParameterActionValueSourceSchema';
import {
  StrategyActionResultValueSourceSchema as _StrategyActionResultValueSourceSchema,
  strategyActionResultValueSourceSchema,
  strategyActionResultValueSourceSchemaRequest,
  strategyActionResultValueSourceSchemaResponse,
} from './StrategyActionResultValueSourceSchema';
import {
  StrategyFirstAvailableInformationBindingSchema as _StrategyFirstAvailableInformationBindingSchema,
  strategyFirstAvailableInformationBindingSchema,
  strategyFirstAvailableInformationBindingSchemaRequest,
  strategyFirstAvailableInformationBindingSchemaResponse,
} from './StrategyFirstAvailableInformationBindingSchema';

/**
 * Cast schema for the DraftCompletionActionStepBindingsValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionStepBindingsValue =
  core.cast.identity<DraftCompletionActionStepBindingsValue>();

/**
 * Use a configured slot or alias as the key and its selected resource ID or value source as the value.
 */
export type DraftCompletionActionStepBindingsValue =
  | DraftCompletionActionStepBindingsValue.RunInput
  | DraftCompletionActionStepBindingsValue.WorkflowDetailUrl
  | DraftCompletionActionStepBindingsValue.WorkflowContext
  | DraftCompletionActionStepBindingsValue.AnalysisParameter
  | DraftCompletionActionStepBindingsValue.MergedAnalysisParameter
  | DraftCompletionActionStepBindingsValue.ComputedParameter
  | DraftCompletionActionStepBindingsValue.ActionResult
  | DraftCompletionActionStepBindingsValue.FirstAvailable;

export namespace DraftCompletionActionStepBindingsValue {
  export interface RunInput extends _StrategyRunInputActionValueSourceSchema {
    type: 'run_input';
  }
  export interface WorkflowDetailUrl extends _StrategyWorkflowDetailUrlActionValueSourceSchema {
    type: 'workflow_detail_url';
  }
  export interface WorkflowContext extends _StrategyWorkflowContextValueSourceSchema {
    type: 'workflow_context';
  }
  export interface AnalysisParameter extends _StrategyAnalysisParameterActionValueSourceSchema {
    type: 'analysis_parameter';
  }
  export interface MergedAnalysisParameter
    extends _StrategyMergedAnalysisParameterActionValueSourceSchema {
    type: 'merged_analysis_parameter';
  }
  export interface ComputedParameter extends _StrategyComputedParameterActionValueSourceSchema {
    type: 'computed_parameter';
  }
  export interface ActionResult extends _StrategyActionResultValueSourceSchema {
    type: 'action_result';
  }
  export interface FirstAvailable extends _StrategyFirstAvailableInformationBindingSchema {
    type: 'first_available';
  }
}

export const draftCompletionActionStepBindingsValueResponse =
  core.cast.identity<DraftCompletionActionStepBindingsValue>();

export const draftCompletionActionStepBindingsValueRequest =
  core.cast.identity<DraftCompletionActionStepBindingsValue>();
