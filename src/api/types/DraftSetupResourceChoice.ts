import * as core from '../../core';
import {
  ExistingResourceChoice as _ExistingResourceChoice,
  existingResourceChoice,
  existingResourceChoiceRequest,
  existingResourceChoiceResponse,
} from './ExistingResourceChoice';
import {
  CreateResourceChoice as _CreateResourceChoice,
  createResourceChoice,
  createResourceChoiceRequest,
  createResourceChoiceResponse,
} from './CreateResourceChoice';
import {
  LaterResourceChoice as _LaterResourceChoice,
  laterResourceChoice,
  laterResourceChoiceRequest,
  laterResourceChoiceResponse,
} from './LaterResourceChoice';

/**
 * Cast schema for the DraftSetupResourceChoice model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSetupResourceChoice = core.cast.identity<DraftSetupResourceChoice>();

/**
 * Selected option from the configured set of valid values.
 */
export type DraftSetupResourceChoice =
  | DraftSetupResourceChoice.Existing
  | DraftSetupResourceChoice.Create
  | DraftSetupResourceChoice.Later;

export namespace DraftSetupResourceChoice {
  export interface Existing extends _ExistingResourceChoice {
    mode: 'existing';
  }
  export interface Create extends _CreateResourceChoice {
    mode: 'create';
  }
  export interface Later extends _LaterResourceChoice {
    mode: 'later';
  }
}

export const draftSetupResourceChoiceResponse = core.cast.identity<DraftSetupResourceChoice>();

export const draftSetupResourceChoiceRequest = core.cast.identity<DraftSetupResourceChoice>();
