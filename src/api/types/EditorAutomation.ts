import * as core from '../../core';
import {
  WorkingDraft,
  workingDraft,
  workingDraftRequest,
  workingDraftResponse,
} from './WorkingDraft';
import { DraftTarget, draftTarget, draftTargetRequest, draftTargetResponse } from './DraftTarget';

/**
 * Exact working draft, including changes that have not been saved.
 */
export interface EditorAutomation {
  /** Complete native authoring state, including input defaults and pending setup. */
  working_draft?: WorkingDraft;
  /** Optimistic identity of the persisted automation independent of working edits. */
  target?: DraftTarget;
}

/**
 * Cast schema for the EditorAutomation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const editorAutomation = core.cast.identity<EditorAutomation>();

/**
 * Cast schema for mapping API responses to the EditorAutomation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const editorAutomationResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['working_draft', 'target']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    working_draft:
      raw['working_draft'] == null
        ? raw['working_draft']
        : workingDraftResponse.parse(raw['working_draft']),
    target: raw['target'] == null ? raw['target'] : draftTargetResponse.parse(raw['target']),
  };
}, []);

/**
 * Cast schema for mapping the EditorAutomation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const editorAutomationRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    working_draft:
      raw['working_draft'] == null
        ? raw['working_draft']
        : workingDraftRequest.parse(raw['working_draft']),
    target: raw['target'] == null ? raw['target'] : draftTargetRequest.parse(raw['target']),
  };
}, []);
