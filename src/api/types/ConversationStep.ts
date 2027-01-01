import * as core from '../../core';
import { Channel690Enum, channel690Enum } from './Channel690Enum';
import { Finding, finding, findingRequest, findingResponse } from './Finding';
import { NewInput, newInput, newInputRequest, newInputResponse } from './NewInput';

/**
 * Editable instructions and finding definitions for a call or AI chat.
 */
export interface ConversationStep {
  channel: Channel690Enum;
  /** Reviewable conversation instructions. */
  instructions: string;
  /** Proposed finding definitions and optional associations. */
  findings: Finding[];
  /** Additional approved placeholders. */
  inputs: NewInput[];
}

/**
 * Cast schema for the ConversationStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const conversationStep = core.cast.identity<ConversationStep>();

/**
 * Cast schema for mapping API responses to the ConversationStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const conversationStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['channel', 'instructions', 'findings', 'inputs']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      channel: raw['channel'],
      instructions: raw['instructions'],
      findings: Array.isArray(raw['findings'])
        ? (raw['findings'] as any[]).map((v: any) => (v == null ? v : findingResponse.parse(v)))
        : (raw['findings'] as any),
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) => (v == null ? v : newInputResponse.parse(v)))
        : (raw['inputs'] as any),
    };
  },
  ['channel', 'instructions', 'findings', 'inputs'],
);

/**
 * Cast schema for mapping the ConversationStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const conversationStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      channel: raw['channel'],
      instructions: raw['instructions'],
      findings: Array.isArray(raw['findings'])
        ? (raw['findings'] as any[]).map((v: any) => (v == null ? v : findingRequest.parse(v)))
        : (raw['findings'] as any),
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) => (v == null ? v : newInputRequest.parse(v)))
        : (raw['inputs'] as any),
    };
  },
  ['channel', 'instructions', 'findings', 'inputs'],
);
