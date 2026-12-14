import * as core from '../../core';
import {
  StrategyRunDisplaySchemaContactNameFallback,
  strategyRunDisplaySchemaContactNameFallback,
  strategyRunDisplaySchemaContactNameFallbackRequest,
  strategyRunDisplaySchemaContactNameFallbackResponse,
} from './StrategyRunDisplaySchemaContactNameFallback';
import {
  StrategyRunDisplaySchemaBadgesItem,
  strategyRunDisplaySchemaBadgesItem,
  strategyRunDisplaySchemaBadgesItemRequest,
  strategyRunDisplaySchemaBadgesItemResponse,
} from './StrategyRunDisplaySchemaBadgesItem';
import { StrategyRunDisplaySchemaBadges } from './StrategyRunDisplaySchemaBadges';

/**
 * Frozen field choices used only for human-readable run presentation.

Fields:
  contact_name_fallback: Optional scalar source used when no saved name exists.
  badges: Ordered unique source references; absent values do not occupy space.
 */
export interface StrategyRunDisplaySchema {
  /** Field used as the displayed name when the contact has no saved name. Use run_metadata to read an exact key from that run. If the field has no usable value, the run shows its phone number or email when available. */
  contact_name_fallback?: StrategyRunDisplaySchemaContactNameFallback | null;
  /** Ordered field references for automation badges. A run_metadata source displays a string from the run's own metadata. Missing, blank and non-string values are omitted. */
  badges?: StrategyRunDisplaySchemaBadgesItem[];
}

export namespace StrategyRunDisplaySchema {
  export type ContactNameFallback = StrategyRunDisplaySchemaContactNameFallback;
  export type Badges = StrategyRunDisplaySchemaBadges;
  export namespace Badges {
    export type Item = StrategyRunDisplaySchemaBadgesItem;
  }
}

/**
 * Cast schema for the StrategyRunDisplaySchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyRunDisplaySchema = core.cast.identity<StrategyRunDisplaySchema>();

/**
 * Cast schema for mapping API responses to the StrategyRunDisplaySchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyRunDisplaySchemaResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['contact_name_fallback', 'badges']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    contact_name_fallback: raw['contact_name_fallback'],
    badges: raw['badges'],
  };
}, []);

/**
 * Cast schema for mapping the StrategyRunDisplaySchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyRunDisplaySchemaRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { contact_name_fallback: raw['contact_name_fallback'], badges: raw['badges'] };
}, []);
