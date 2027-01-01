import * as core from '../../core';
import {
  PageChoiceValue,
  pageChoiceValue,
  pageChoiceValueRequest,
  pageChoiceValueResponse,
} from './PageChoiceValue';

/**
 * One available choice, in rendered order.
 */
export interface PageChoice {
  /** Visible option text. */
  label: string;
  /** Exact option value. */
  value: PageChoiceValue;
  /** Whether selected, if observed. */
  selected?: boolean;
  /** Whether unavailable, if observed. */
  disabled?: boolean;
}

export namespace PageChoice {
  export type Value = PageChoiceValue;
}

/**
 * Cast schema for the PageChoice model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const pageChoice = core.cast.identity<PageChoice>();

/**
 * Cast schema for mapping API responses to the PageChoice application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const pageChoiceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['label', 'value', 'selected', 'disabled']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      label: raw['label'],
      value: raw['value'],
      selected: raw['selected'],
      disabled: raw['disabled'],
    };
  },
  ['label', 'value'],
);

/**
 * Cast schema for mapping the PageChoice application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const pageChoiceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      label: raw['label'],
      value: raw['value'],
      selected: raw['selected'],
      disabled: raw['disabled'],
    };
  },
  ['label', 'value'],
);
