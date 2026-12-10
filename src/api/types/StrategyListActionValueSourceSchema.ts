import * as core from '../../core';
import {
  StrategyListActionValueSourceSchemaItemsItem,
  strategyListActionValueSourceSchemaItemsItem,
  strategyListActionValueSourceSchemaItemsItemRequest,
  strategyListActionValueSourceSchemaItemsItemResponse,
} from './StrategyListActionValueSourceSchemaItemsItem';
import { StrategyListActionValueSourceSchemaItems } from './StrategyListActionValueSourceSchemaItems';

/**
 * Build an ordered array from independently resolved scalar sources.

Items use ordinary sources or ordered fallbacks; nested lists are excluded.
Runtime resolution rejects arrays and objects returned by an item source.
 */
export interface StrategyListActionValueSourceSchema {
  /** Ordered entries included in this list or collection. */
  items: StrategyListActionValueSourceSchemaItemsItem[];
}

export namespace StrategyListActionValueSourceSchema {
  export type Items = StrategyListActionValueSourceSchemaItems;
  export namespace Items {
    export type Item = StrategyListActionValueSourceSchemaItemsItem;
  }
}

/**
 * Cast schema for the StrategyListActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyListActionValueSourceSchema =
  core.cast.identity<StrategyListActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyListActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyListActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['items']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, items: raw['items'] };
  },
  ['items'],
);

/**
 * Cast schema for mapping the StrategyListActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyListActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { items: raw['items'] };
  },
  ['items'],
);
