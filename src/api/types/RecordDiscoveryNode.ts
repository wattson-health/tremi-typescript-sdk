import * as core from '../../core';
import { PageNodeKindEnum, pageNodeKindEnum } from './PageNodeKindEnum';
import { ControlTypeEnum, controlTypeEnum } from './ControlTypeEnum';

/**
 * Describe ordered structure and associated labels without revealing captured values.
 */
export interface RecordDiscoveryNode {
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
  /** Whether this control can be edited. */
  editable?: boolean;
  /** Whether this control is disabled. */
  disabled?: boolean;
  /** Whether a value is required. */
  required?: boolean;
  /** Maximum length accepted by the control. */
  max_length?: number;
  /** Opaque page-local identity of an associated field label. Reuse for equal labels, including labels kept private. Omit for nodes that do not supply a locally resolvable field. */
  label_ref?: string;
  /** Whether capture omitted part of this observed subtree. */
  limited?: boolean;
}

/**
 * Cast schema for the RecordDiscoveryNode model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recordDiscoveryNode = core.cast.identity<RecordDiscoveryNode>();

/**
 * Cast schema for mapping API responses to the RecordDiscoveryNode application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recordDiscoveryNodeResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'ref',
      'parent',
      'kind',
      'label',
      'role',
      'accessible_name',
      'headers',
      'control_type',
      'editable',
      'disabled',
      'required',
      'max_length',
      'label_ref',
      'limited',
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
      label: raw['label'],
      role: raw['role'],
      accessible_name: raw['accessible_name'],
      headers: raw['headers'],
      control_type: raw['control_type'],
      editable: raw['editable'],
      disabled: raw['disabled'],
      required: raw['required'],
      max_length: raw['max_length'],
      label_ref: raw['label_ref'],
      limited: raw['limited'],
    };
  },
  ['ref', 'kind'],
);

/**
 * Cast schema for mapping the RecordDiscoveryNode application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recordDiscoveryNodeRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ref: raw['ref'],
      parent: raw['parent'],
      kind: raw['kind'],
      label: raw['label'],
      role: raw['role'],
      accessible_name: raw['accessible_name'],
      headers: raw['headers'],
      control_type: raw['control_type'],
      editable: raw['editable'],
      disabled: raw['disabled'],
      required: raw['required'],
      max_length: raw['max_length'],
      label_ref: raw['label_ref'],
      limited: raw['limited'],
    };
  },
  ['ref', 'kind'],
);
