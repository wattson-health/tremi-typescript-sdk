import * as core from '../../core';
import { Type2C7Enum, type2C7Enum } from './Type2C7Enum';
import {
  NodeReference,
  nodeReference,
  nodeReferenceRequest,
  nodeReferenceResponse,
} from './NodeReference';

/**
 * One additional conversation finding and its optional page association.
 */
export interface Finding {
  /** Stable extraction key. */
  key: string;
  /** Display label. */
  label: string;
  /** What the conversation should establish. */
  description: string;
  type: Type2C7Enum;
  /** Allowed enum values, otherwise empty. */
  choices: string[];
  /** Whether to prioritize this question. */
  required: boolean;
  /** Suggested editable control, or null for no mapping. */
  destination_ref: NodeReference | null;
}

/**
 * Cast schema for the Finding model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const finding = core.cast.identity<Finding>();

/**
 * Cast schema for mapping API responses to the Finding application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const findingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'label',
      'description',
      'type',
      'choices',
      'required',
      'destination_ref',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      label: raw['label'],
      description: raw['description'],
      type: raw['type'],
      choices: raw['choices'],
      required: raw['required'],
      destination_ref:
        raw['destination_ref'] == null
          ? raw['destination_ref']
          : nodeReferenceResponse.parse(raw['destination_ref']),
    };
  },
  ['key', 'label', 'description', 'type', 'choices', 'required', 'destination_ref'],
);

/**
 * Cast schema for mapping the Finding application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const findingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      label: raw['label'],
      description: raw['description'],
      type: raw['type'],
      choices: raw['choices'],
      required: raw['required'],
      destination_ref:
        raw['destination_ref'] == null
          ? raw['destination_ref']
          : nodeReferenceRequest.parse(raw['destination_ref']),
    };
  },
  ['key', 'label', 'description', 'type', 'choices', 'required', 'destination_ref'],
);
