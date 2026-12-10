import * as core from '../../core';
import {
  StrategyFirstAvailableActionValueSourceSchemaSourcesItem,
  strategyFirstAvailableActionValueSourceSchemaSourcesItem,
  strategyFirstAvailableActionValueSourceSchemaSourcesItemRequest,
  strategyFirstAvailableActionValueSourceSchemaSourcesItemResponse,
} from './StrategyFirstAvailableActionValueSourceSchemaSourcesItem';
import {
  StrategyLiteralActionValueSourceSchema,
  strategyLiteralActionValueSourceSchema,
  strategyLiteralActionValueSourceSchemaRequest,
  strategyLiteralActionValueSourceSchemaResponse,
} from './StrategyLiteralActionValueSourceSchema';
import { StrategyFirstAvailableActionValueSourceSchemaSources } from './StrategyFirstAvailableActionValueSourceSchemaSources';

/**
 * Try ordered action sources before an optional explicit literal default.

Sources are ordinary leaves, never list builders or other fallback chains.
A null default means no default; a literal object may explicitly supply null.
 */
export interface StrategyFirstAvailableActionValueSourceSchema {
  /** Value sources evaluated in the order declared by the configuration. */
  sources: StrategyFirstAvailableActionValueSourceSchemaSourcesItem[];
  /** Value used when the caller or configured user leaves this field unset. */
  default?: StrategyLiteralActionValueSourceSchema | null;
}

export namespace StrategyFirstAvailableActionValueSourceSchema {
  export type Sources = StrategyFirstAvailableActionValueSourceSchemaSources;
  export namespace Sources {
    export type Item = StrategyFirstAvailableActionValueSourceSchemaSourcesItem;
  }
}

/**
 * Cast schema for the StrategyFirstAvailableActionValueSourceSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyFirstAvailableActionValueSourceSchema =
  core.cast.identity<StrategyFirstAvailableActionValueSourceSchema>();

/**
 * Cast schema for mapping API responses to the StrategyFirstAvailableActionValueSourceSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyFirstAvailableActionValueSourceSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['sources', 'default']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      sources: raw['sources'],
      default:
        raw['default'] == null
          ? raw['default']
          : strategyLiteralActionValueSourceSchemaResponse.parse(raw['default']),
    };
  },
  ['sources'],
);

/**
 * Cast schema for mapping the StrategyFirstAvailableActionValueSourceSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyFirstAvailableActionValueSourceSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      sources: raw['sources'],
      default:
        raw['default'] == null
          ? raw['default']
          : strategyLiteralActionValueSourceSchemaRequest.parse(raw['default']),
    };
  },
  ['sources'],
);
