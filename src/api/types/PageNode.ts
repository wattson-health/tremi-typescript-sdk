import * as core from '../../core';
import { PageNodeKindEnum, pageNodeKindEnum } from './PageNodeKindEnum';
import { ControlTypeEnum, controlTypeEnum } from './ControlTypeEnum';
import {
  PageNodeValue,
  pageNodeValue,
  pageNodeValueRequest,
  pageNodeValueResponse,
} from './PageNodeValue';
import { PageChoice, pageChoice, pageChoiceRequest, pageChoiceResponse } from './PageChoice';
import {
  PageNodeMinimum,
  pageNodeMinimum,
  pageNodeMinimumRequest,
  pageNodeMinimumResponse,
} from './PageNodeMinimum';
import {
  PageNodeMaximum,
  pageNodeMaximum,
  pageNodeMaximumRequest,
  pageNodeMaximumResponse,
} from './PageNodeMaximum';
import {
  PageNodeStep,
  pageNodeStep,
  pageNodeStepRequest,
  pageNodeStepResponse,
} from './PageNodeStep';

/**
 * One observation in reading order. Omit unknown properties.
 */
export interface PageNode {
  /** Unique within this page, independent of its text. */
  ref: string;
  /** Earlier enclosing node reference on this page. */
  parent?: string;
  /** * `section` - section
   * `group` - group
   * `heading` - heading
   * `text` - text
   * `status` - status
   * `warning` - warning
   * `list` - list
   * `item` - item
   * `table` - table
   * `row` - row
   * `header` - header
   * `cell` - cell
   * `navigation` - navigation
   * `link` - link
   * `button` - button
   * `control` - control */
  kind: PageNodeKindEnum;
  /** Rendered text at this node, excluding separately represented descendants. */
  text?: string;
  /** Associated control or field label. */
  label?: string;
  /** Observed accessibility role. */
  role?: string;
  /** Accessible name if distinct from the visible label. */
  accessible_name?: string;
  /** Earlier header references associated with this cell. */
  headers?: string[];
  /** * `input` - input
   * `text` - text
   * `textarea` - textarea
   * `select` - select
   * `checkbox` - checkbox
   * `radio` - radio
   * `number` - number
   * `date` - date
   * `time` - time
   * `datetime-local` - datetime-local
   * `email` - email
   * `tel` - tel
   * `url` - url
   * `search` - search
   * `range` - range
   * `color` - color
   * `month` - month
   * `week` - week
   * `combobox` - combobox
   * `switch` - switch
   * `contenteditable` - contenteditable
   * `other` - other */
  control_type?: ControlTypeEnum;
  /** Observed current value. Omission means unknown, empty text means blank. */
  value?: PageNodeValue;
  /** Available options in display order. */
  choices?: PageChoice[];
  /** Whether this control can be edited. */
  editable?: boolean;
  /** Whether this control is disabled. */
  disabled?: boolean;
  /** Whether a value is required. */
  required?: boolean;
  /** Observed lower bound. */
  minimum?: PageNodeMinimum;
  /** Observed upper bound. */
  maximum?: PageNodeMaximum;
  /** Observed increment. */
  step?: PageNodeStep;
  /** Maximum length accepted by the control. */
  max_length?: number;
  /** Whether this element is selected. */
  selected?: boolean;
}

export namespace PageNode {
  export type Value = PageNodeValue;
  export type Minimum = PageNodeMinimum;
  export type Maximum = PageNodeMaximum;
  export type Step = PageNodeStep;
}

/**
 * Cast schema for the PageNode model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pageNode = core.cast.identity<PageNode>();

/**
 * Cast schema for mapping API responses to the PageNode application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pageNodeResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'ref',
      'parent',
      'kind',
      'text',
      'label',
      'role',
      'accessible_name',
      'headers',
      'control_type',
      'value',
      'choices',
      'editable',
      'disabled',
      'required',
      'minimum',
      'maximum',
      'step',
      'max_length',
      'selected',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      ref: raw['ref'],
      parent: raw['parent'],
      kind: raw['kind'],
      text: raw['text'],
      label: raw['label'],
      role: raw['role'],
      accessible_name: raw['accessible_name'],
      headers: raw['headers'],
      control_type: raw['control_type'],
      value: raw['value'],
      choices: Array.isArray(raw['choices'])
        ? (raw['choices'] as any[]).map((v: any) => (v == null ? v : pageChoiceResponse.parse(v)))
        : (raw['choices'] as any),
      editable: raw['editable'],
      disabled: raw['disabled'],
      required: raw['required'],
      minimum: raw['minimum'],
      maximum: raw['maximum'],
      step: raw['step'],
      max_length: raw['max_length'],
      selected: raw['selected'],
    };
  },
  ['ref', 'kind'],
);

/**
 * Cast schema for mapping the PageNode application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pageNodeRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ref: raw['ref'],
      parent: raw['parent'],
      kind: raw['kind'],
      text: raw['text'],
      label: raw['label'],
      role: raw['role'],
      accessible_name: raw['accessible_name'],
      headers: raw['headers'],
      control_type: raw['control_type'],
      value: raw['value'],
      choices: Array.isArray(raw['choices'])
        ? (raw['choices'] as any[]).map((v: any) => (v == null ? v : pageChoiceRequest.parse(v)))
        : (raw['choices'] as any),
      editable: raw['editable'],
      disabled: raw['disabled'],
      required: raw['required'],
      minimum: raw['minimum'],
      maximum: raw['maximum'],
      step: raw['step'],
      max_length: raw['max_length'],
      selected: raw['selected'],
    };
  },
  ['ref', 'kind'],
);
