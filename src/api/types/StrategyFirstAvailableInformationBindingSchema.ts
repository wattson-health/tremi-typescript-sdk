import * as core from '../../core';
import {
  StrategyFirstAvailableInformationBindingSchemaSourcesItem,
  strategyFirstAvailableInformationBindingSchemaSourcesItem,
  strategyFirstAvailableInformationBindingSchemaSourcesItemRequest,
  strategyFirstAvailableInformationBindingSchemaSourcesItemResponse,
} from './StrategyFirstAvailableInformationBindingSchemaSourcesItem';
import {
  StrategyLiteralActionValueSourceSchema,
  strategyLiteralActionValueSourceSchema,
  strategyLiteralActionValueSourceSchemaRequest,
  strategyLiteralActionValueSourceSchemaResponse,
} from './StrategyLiteralActionValueSourceSchema';
import { StrategyFirstAvailableInformationBindingSchemaSources } from './StrategyFirstAvailableInformationBindingSchemaSources';

/**
 * Resolve inserted information from ordered sources and an optional default.

Candidates cannot contain templates, lists, or nested fallback chains. A null
default means no default; a literal object can explicitly supply null.
 */
export interface StrategyFirstAvailableInformationBindingSchema {
  /** Value sources evaluated in the order declared by the configuration. */
  sources: StrategyFirstAvailableInformationBindingSchemaSourcesItem[];
  /** Value used when the caller or configured user leaves this field unset. */
  default?: StrategyLiteralActionValueSourceSchema | null;
}

export namespace StrategyFirstAvailableInformationBindingSchema {
  export type Sources = StrategyFirstAvailableInformationBindingSchemaSources;
  export namespace Sources {
    export type Item = StrategyFirstAvailableInformationBindingSchemaSourcesItem;
  }
}

/**
 * Cast schema for the StrategyFirstAvailableInformationBindingSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyFirstAvailableInformationBindingSchema =
  core.cast.identity<StrategyFirstAvailableInformationBindingSchema>();

/**
 * Cast schema for mapping API responses to the StrategyFirstAvailableInformationBindingSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyFirstAvailableInformationBindingSchemaResponse = core.cast.object(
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
 * Cast schema for mapping the StrategyFirstAvailableInformationBindingSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyFirstAvailableInformationBindingSchemaRequest = core.cast.object(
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
