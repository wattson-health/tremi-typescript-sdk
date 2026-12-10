import * as core from '../../core';
import {
  StrategyStringPostCallAnalysisVariableSchema as _StrategyStringPostCallAnalysisVariableSchema,
  strategyStringPostCallAnalysisVariableSchema,
  strategyStringPostCallAnalysisVariableSchemaRequest,
  strategyStringPostCallAnalysisVariableSchemaResponse,
} from './StrategyStringPostCallAnalysisVariableSchema';
import {
  StrategyEnumPostCallAnalysisVariableSchema as _StrategyEnumPostCallAnalysisVariableSchema,
  strategyEnumPostCallAnalysisVariableSchema,
  strategyEnumPostCallAnalysisVariableSchemaRequest,
  strategyEnumPostCallAnalysisVariableSchemaResponse,
} from './StrategyEnumPostCallAnalysisVariableSchema';
import {
  StrategyBooleanPostCallAnalysisVariableSchema as _StrategyBooleanPostCallAnalysisVariableSchema,
  strategyBooleanPostCallAnalysisVariableSchema,
  strategyBooleanPostCallAnalysisVariableSchemaRequest,
  strategyBooleanPostCallAnalysisVariableSchemaResponse,
} from './StrategyBooleanPostCallAnalysisVariableSchema';
import {
  StrategyNumberPostCallAnalysisVariableSchema as _StrategyNumberPostCallAnalysisVariableSchema,
  strategyNumberPostCallAnalysisVariableSchema,
  strategyNumberPostCallAnalysisVariableSchemaRequest,
  strategyNumberPostCallAnalysisVariableSchemaResponse,
} from './StrategyNumberPostCallAnalysisVariableSchema';

/**
 * Cast schema for the StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const strategyPromptObjectiveSchemaPostCallAnalysisVariablesItem =
  core.cast.identity<StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem>();

export type StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem =
  | StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem.String
  | StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem.Enum
  | StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem.Boolean
  | StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem.Number;

export namespace StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem {
  export interface String extends _StrategyStringPostCallAnalysisVariableSchema {
    type: 'string';
  }
  export interface Enum extends _StrategyEnumPostCallAnalysisVariableSchema {
    type: 'enum';
  }
  export interface Boolean extends _StrategyBooleanPostCallAnalysisVariableSchema {
    type: 'boolean';
  }
  export interface Number extends _StrategyNumberPostCallAnalysisVariableSchema {
    type: 'number';
  }
}

export const strategyPromptObjectiveSchemaPostCallAnalysisVariablesItemResponse =
  core.cast.identity<StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem>();

export const strategyPromptObjectiveSchemaPostCallAnalysisVariablesItemRequest =
  core.cast.identity<StrategyPromptObjectiveSchemaPostCallAnalysisVariablesItem>();
