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

/**
 * Cast schema for the StrategyListActionValueSourceSchemaItemsItem model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const strategyListActionValueSourceSchemaItemsItem =
  core.cast.identity<StrategyListActionValueSourceSchemaItemsItem>();

export type StrategyListActionValueSourceSchemaItemsItem =
  | StrategyListActionValueSourceSchemaItemsItem.Information
  | StrategyListActionValueSourceSchemaItemsItem.RunInput
  | StrategyListActionValueSourceSchemaItemsItem.WorkflowDetailUrl
  | StrategyListActionValueSourceSchemaItemsItem.WorkflowContext
  | StrategyListActionValueSourceSchemaItemsItem.Literal
  | StrategyListActionValueSourceSchemaItemsItem.Template
  | StrategyListActionValueSourceSchemaItemsItem.JsonTemplate
  | StrategyListActionValueSourceSchemaItemsItem.AnalysisParameter
  | StrategyListActionValueSourceSchemaItemsItem.MergedAnalysisParameter
  | StrategyListActionValueSourceSchemaItemsItem.ComputedParameter
  | StrategyListActionValueSourceSchemaItemsItem.ActionResult
  | StrategyListActionValueSourceSchemaItemsItem.FirstAvailable;

export namespace StrategyListActionValueSourceSchemaItemsItem {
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
}

export const strategyListActionValueSourceSchemaItemsItemResponse =
  core.cast.identity<StrategyListActionValueSourceSchemaItemsItem>();

export const strategyListActionValueSourceSchemaItemsItemRequest =
  core.cast.identity<StrategyListActionValueSourceSchemaItemsItem>();
