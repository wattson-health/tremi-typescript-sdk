import * as core from '../../core';
import {
  InputValueSource as _InputValueSource,
  inputValueSource,
  inputValueSourceRequest,
  inputValueSourceResponse,
} from './InputValueSource';
import {
  AnalysisValueSource as _AnalysisValueSource,
  analysisValueSource,
  analysisValueSourceRequest,
  analysisValueSourceResponse,
} from './AnalysisValueSource';
import {
  LiteralValueSource as _LiteralValueSource,
  literalValueSource,
  literalValueSourceRequest,
  literalValueSourceResponse,
} from './LiteralValueSource';
import {
  TemplateValueSource as _TemplateValueSource,
  templateValueSource,
  templateValueSourceRequest,
  templateValueSourceResponse,
} from './TemplateValueSource';

/**
 * Cast schema for the ActionMappingValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const actionMappingValue = core.cast.identity<ActionMappingValue>();

export type ActionMappingValue =
  | ActionMappingValue.RunInput
  | ActionMappingValue.AnalysisParameter
  | ActionMappingValue.Literal
  | ActionMappingValue.Template;

export namespace ActionMappingValue {
  export interface RunInput extends _InputValueSource {
    type: 'run_input';
  }
  export interface AnalysisParameter extends _AnalysisValueSource {
    type: 'analysis_parameter';
  }
  export interface Literal extends _LiteralValueSource {
    type: 'literal';
  }
  export interface Template extends _TemplateValueSource {
    type: 'template';
  }
}

export const actionMappingValueResponse = core.cast.identity<ActionMappingValue>();

export const actionMappingValueRequest = core.cast.identity<ActionMappingValue>();
