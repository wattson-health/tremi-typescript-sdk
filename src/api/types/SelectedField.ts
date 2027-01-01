import * as core from '../../core';
import { AiFieldRoleEnum, aiFieldRoleEnum } from './AiFieldRoleEnum';
import { SelectedFieldKindEnum, selectedFieldKindEnum } from './SelectedFieldKindEnum';
import { Channel690Enum, channel690Enum } from './Channel690Enum';

/**
 * One chosen role on a page. Labels and constraints come from the referenced node.
 */
export interface SelectedField {
  /** Request-local page reference. */
  page_ref: string;
  /** Node reference within that page. */
  ref: string;
  /** * `source` - source
   * `destination` - destination */
  role: AiFieldRoleEnum;
  /** * `boolean` - boolean
   * `checkbox` - checkbox
   * `date` - date
   * `datetime` - datetime
   * `email` - email
   * `enum` - enum
   * `input` - input
   * `integer` - integer
   * `number` - number
   * `phone_number` - phone_number
   * `select` - select
   * `string` - string
   * `string_list` - string_list
   * `textarea` - textarea
   * `timezone` - timezone
   * `url` - url */
  kind: SelectedFieldKindEnum;
  /** Intended workflow key. Omit when the relationship is undecided. */
  key?: string;
  /** True when the user manually confirmed this relationship. Requires a key. */
  confirmed?: boolean;
  channel?: Channel690Enum;
  /** Optional confirmation of the observed label. Must match the supplied page. */
  label?: string;
}

/**
 * Cast schema for the SelectedField model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const selectedField = core.cast.identity<SelectedField>();

/**
 * Cast schema for mapping API responses to the SelectedField application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const selectedFieldResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'page_ref',
      'ref',
      'role',
      'kind',
      'key',
      'confirmed',
      'channel',
      'label',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      role: raw['role'],
      kind: raw['kind'],
      key: raw['key'],
      confirmed: raw['confirmed'],
      channel: raw['channel'],
      label: raw['label'],
    };
  },
  ['page_ref', 'ref', 'role', 'kind'],
);

/**
 * Cast schema for mapping the SelectedField application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const selectedFieldRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      page_ref: raw['page_ref'],
      ref: raw['ref'],
      role: raw['role'],
      kind: raw['kind'],
      key: raw['key'],
      confirmed: raw['confirmed'],
      channel: raw['channel'],
      label: raw['label'],
    };
  },
  ['page_ref', 'ref', 'role', 'kind'],
);
