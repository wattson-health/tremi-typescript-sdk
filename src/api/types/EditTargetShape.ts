import * as core from '../../core';
import { AddEdit as _AddEdit, addEdit, addEditRequest, addEditResponse } from './AddEdit';
import {
  ExistingEdit as _ExistingEdit,
  existingEdit,
  existingEditRequest,
  existingEditResponse,
} from './ExistingEdit';

/**
 * Cast schema for the EditTargetShape model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const editTargetShape = core.cast.identity<EditTargetShape>();

/**
 * Auditable scoped action proposal.
 */
export type EditTargetShape =
  | EditTargetShape.Add
  | EditTargetShape.Refine
  | EditTargetShape.Replace;

export namespace EditTargetShape {
  export interface Add extends _AddEdit {
    edit: 'add';
  }
  export interface Refine extends _ExistingEdit {
    edit: 'refine';
  }
  export interface Replace extends _ExistingEdit {
    edit: 'replace';
  }
}

export const editTargetShapeResponse = core.cast.identity<EditTargetShape>();

export const editTargetShapeRequest = core.cast.identity<EditTargetShape>();
