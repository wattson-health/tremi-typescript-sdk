import * as core from '../../core';
import {
  StrategyInboundInputSchemaSourceEnum,
  strategyInboundInputSchemaSourceEnum,
} from './StrategyInboundInputSchemaSourceEnum';

/**
 * Supply a shared run input from authenticated incoming activity.

Analysis values become available when the provider finishes the conversation.
Literal values use the same type validation as manually supplied run inputs.
 */
export interface StrategyInboundInputSchema {
  source: StrategyInboundInputSchemaSourceEnum;
  /** Configured identifier of the analysis field to read. */
  parameter_key?: string | null;
  /** Value supplied for this field, interpreted according to its declared type. */
  value?: unknown;
}

/**
 * Cast schema for the StrategyInboundInputSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyInboundInputSchema = core.cast.identity<StrategyInboundInputSchema>();

/**
 * Cast schema for mapping API responses to the StrategyInboundInputSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyInboundInputSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['source', 'parameter_key', 'value']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      source: raw['source'],
      parameter_key: raw['parameter_key'],
      value: raw['value'],
    };
  },
  ['source'],
);

/**
 * Cast schema for mapping the StrategyInboundInputSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyInboundInputSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { source: raw['source'], parameter_key: raw['parameter_key'], value: raw['value'] };
  },
  ['source'],
);
