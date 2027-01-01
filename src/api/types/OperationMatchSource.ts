import * as core from '../../core';
import {
  FieldSource as _FieldSource,
  fieldSource,
  fieldSourceRequest,
  fieldSourceResponse,
} from './FieldSource';
import {
  FactSource as _FactSource,
  factSource,
  factSourceRequest,
  factSourceResponse,
} from './FactSource';
import {
  ColumnSource as _ColumnSource,
  columnSource,
  columnSourceRequest,
  columnSourceResponse,
} from './ColumnSource';

/**
 * Cast schema for the OperationMatchSource model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const operationMatchSource = core.cast.identity<OperationMatchSource>();

/**
 * Page-qualified or explicitly supplied source.
 */
export type OperationMatchSource =
  | OperationMatchSource.Field
  | OperationMatchSource.Fact
  | OperationMatchSource.Column;

export namespace OperationMatchSource {
  export interface Field extends _FieldSource {
    type: 'field';
  }
  export interface Fact extends _FactSource {
    type: 'fact';
  }
  export interface Column extends _ColumnSource {
    type: 'column';
  }
}

export const operationMatchSourceResponse = core.cast.identity<OperationMatchSource>();

export const operationMatchSourceRequest = core.cast.identity<OperationMatchSource>();
