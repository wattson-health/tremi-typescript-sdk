import * as core from '../../core';
import {
  StrategyManualTriggerSchema as _StrategyManualTriggerSchema,
  strategyManualTriggerSchema,
  strategyManualTriggerSchemaRequest,
  strategyManualTriggerSchemaResponse,
} from './StrategyManualTriggerSchema';
import {
  DraftExternalEventTrigger as _DraftExternalEventTrigger,
  draftExternalEventTrigger,
  draftExternalEventTriggerRequest,
  draftExternalEventTriggerResponse,
} from './DraftExternalEventTrigger';

/**
 * Cast schema for the StrategyDraftConfigSchemaTrigger model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const strategyDraftConfigSchemaTrigger =
  core.cast.identity<StrategyDraftConfigSchemaTrigger>();

/**
 * Rule defining how an event can start the automation.
 */
export type StrategyDraftConfigSchemaTrigger =
  | StrategyDraftConfigSchemaTrigger.Manual
  | StrategyDraftConfigSchemaTrigger.ExternalEvent;

export namespace StrategyDraftConfigSchemaTrigger {
  export interface Manual extends _StrategyManualTriggerSchema {
    type: 'manual';
  }
  export interface ExternalEvent extends _DraftExternalEventTrigger {
    type: 'external_event';
  }
}

export const strategyDraftConfigSchemaTriggerResponse =
  core.cast.identity<StrategyDraftConfigSchemaTrigger>();

export const strategyDraftConfigSchemaTriggerRequest =
  core.cast.identity<StrategyDraftConfigSchemaTrigger>();
