import * as core from '../../core';
import {
  StrategyInformationActionValueSourceSchema as _StrategyInformationActionValueSourceSchema,
  strategyInformationActionValueSourceSchema,
  strategyInformationActionValueSourceSchemaRequest,
  strategyInformationActionValueSourceSchemaResponse,
} from './StrategyInformationActionValueSourceSchema';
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
  StrategyLiteralActionValueSourceSchema as _StrategyLiteralActionValueSourceSchema,
  strategyLiteralActionValueSourceSchema,
  strategyLiteralActionValueSourceSchemaRequest,
  strategyLiteralActionValueSourceSchemaResponse,
} from './StrategyLiteralActionValueSourceSchema';
import {
  StrategyTemplateActionValueSourceSchema as _StrategyTemplateActionValueSourceSchema,
  strategyTemplateActionValueSourceSchema,
  strategyTemplateActionValueSourceSchemaRequest,
  strategyTemplateActionValueSourceSchemaResponse,
} from './StrategyTemplateActionValueSourceSchema';
import {
  StrategyJsonTemplateActionValueSourceSchema as _StrategyJsonTemplateActionValueSourceSchema,
  strategyJsonTemplateActionValueSourceSchema,
  strategyJsonTemplateActionValueSourceSchemaRequest,
  strategyJsonTemplateActionValueSourceSchemaResponse,
} from './StrategyJsonTemplateActionValueSourceSchema';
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
  StrategyFirstAvailableActionValueSourceSchema as _StrategyFirstAvailableActionValueSourceSchema,
  strategyFirstAvailableActionValueSourceSchema,
  strategyFirstAvailableActionValueSourceSchemaRequest,
  strategyFirstAvailableActionValueSourceSchemaResponse,
} from './StrategyFirstAvailableActionValueSourceSchema';
import {
  StrategyListActionValueSourceSchema as _StrategyListActionValueSourceSchema,
  strategyListActionValueSourceSchema,
  strategyListActionValueSourceSchemaRequest,
  strategyListActionValueSourceSchemaResponse,
} from './StrategyListActionValueSourceSchema';

/**
 * Cast schema for the DraftCompletionActionStepInputMappingValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftCompletionActionStepInputMappingValue =
  core.cast.identity<DraftCompletionActionStepInputMappingValue>();

/**
 * Use the destination automation input key and define where that value should be obtained.
 */
export type DraftCompletionActionStepInputMappingValue =
  | DraftCompletionActionStepInputMappingValue.Information
  | DraftCompletionActionStepInputMappingValue.RunInput
  | DraftCompletionActionStepInputMappingValue.WorkflowDetailUrl
  | DraftCompletionActionStepInputMappingValue.WorkflowContext
  | DraftCompletionActionStepInputMappingValue.Literal
  | DraftCompletionActionStepInputMappingValue.Template
  | DraftCompletionActionStepInputMappingValue.JsonTemplate
  | DraftCompletionActionStepInputMappingValue.AnalysisParameter
  | DraftCompletionActionStepInputMappingValue.MergedAnalysisParameter
  | DraftCompletionActionStepInputMappingValue.ComputedParameter
  | DraftCompletionActionStepInputMappingValue.ActionResult
  | DraftCompletionActionStepInputMappingValue.FirstAvailable
  | DraftCompletionActionStepInputMappingValue.List;

export namespace DraftCompletionActionStepInputMappingValue {
  export interface Information extends _StrategyInformationActionValueSourceSchema {
    type: 'information';
  }
  export interface RunInput extends _StrategyRunInputActionValueSourceSchema {
    type: 'run_input';
  }
  export interface WorkflowDetailUrl extends _StrategyWorkflowDetailUrlActionValueSourceSchema {
    type: 'workflow_detail_url';
  }
  export interface WorkflowContext extends _StrategyWorkflowContextValueSourceSchema {
    type: 'workflow_context';
  }
  export interface Literal extends _StrategyLiteralActionValueSourceSchema {
    type: 'literal';
  }
  export interface Template extends _StrategyTemplateActionValueSourceSchema {
    type: 'template';
  }
  export interface JsonTemplate extends _StrategyJsonTemplateActionValueSourceSchema {
    type: 'json_template';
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
  export interface FirstAvailable extends _StrategyFirstAvailableActionValueSourceSchema {
    type: 'first_available';
  }
  export interface List extends _StrategyListActionValueSourceSchema {
    type: 'list';
  }
}

export const draftCompletionActionStepInputMappingValueResponse =
  core.cast.identity<DraftCompletionActionStepInputMappingValue>();

export const draftCompletionActionStepInputMappingValueRequest =
  core.cast.identity<DraftCompletionActionStepInputMappingValue>();
