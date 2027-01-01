import * as core from '../../core';
import { PageNodeKindEnum, pageNodeKindEnum } from './PageNodeKindEnum';
import { ControlTypeEnum, controlTypeEnum } from './ControlTypeEnum';

/**
 * Only structural and type descriptors leave the browser for population.
 */
export interface PopulationNode {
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
  /** Whether this enclosing group collects records. */
  collection?: boolean;
}

/**
 * Cast schema for the PopulationNode model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const populationNode = core.cast.identity<PopulationNode>();

/**
 * Cast schema for mapping API responses to the PopulationNode application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const populationNodeResponse = core.cast.object(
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
      'collection',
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
      collection: raw['collection'],
    };
  },
  ['ref', 'kind'],
);

/**
 * Cast schema for mapping the PopulationNode application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const populationNodeRequest = core.cast.object(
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
      collection: raw['collection'],
    };
  },
  ['ref', 'kind'],
);
