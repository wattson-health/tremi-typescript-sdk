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

/**
 * Cast schema for the StrategyActionComparisonConditionSchemaSource model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const strategyActionComparisonConditionSchemaSource =
  core.cast.identity<StrategyActionComparisonConditionSchemaSource>();

/**
 * Where the configured or captured value comes from.
 */
export type StrategyActionComparisonConditionSchemaSource =
  | StrategyActionComparisonConditionSchemaSource.Information
  | StrategyActionComparisonConditionSchemaSource.RunInput
  | StrategyActionComparisonConditionSchemaSource.WorkflowDetailUrl
  | StrategyActionComparisonConditionSchemaSource.WorkflowContext
  | StrategyActionComparisonConditionSchemaSource.Literal
  | StrategyActionComparisonConditionSchemaSource.Template
  | StrategyActionComparisonConditionSchemaSource.JsonTemplate
  | StrategyActionComparisonConditionSchemaSource.AnalysisParameter
  | StrategyActionComparisonConditionSchemaSource.MergedAnalysisParameter
  | StrategyActionComparisonConditionSchemaSource.ComputedParameter
  | StrategyActionComparisonConditionSchemaSource.ActionResult;

export namespace StrategyActionComparisonConditionSchemaSource {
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
}

export const strategyActionComparisonConditionSchemaSourceResponse =
  core.cast.identity<StrategyActionComparisonConditionSchemaSource>();

export const strategyActionComparisonConditionSchemaSourceRequest =
  core.cast.identity<StrategyActionComparisonConditionSchemaSource>();
