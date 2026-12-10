import * as core from '../../core';
import {
  StrategyRunDisplaySchema,
  strategyRunDisplaySchema,
  strategyRunDisplaySchemaRequest,
  strategyRunDisplaySchemaResponse,
} from './StrategyRunDisplaySchema';
import { SchemaVersion, schemaVersion } from './SchemaVersion';
import {
  ComputedParameterDefinition,
  computedParameterDefinition,
  computedParameterDefinitionRequest,
  computedParameterDefinitionResponse,
} from './ComputedParameterDefinition';
import {
  StrategySchedulingSchema,
  strategySchedulingSchema,
  strategySchedulingSchemaRequest,
  strategySchedulingSchemaResponse,
} from './StrategySchedulingSchema';
import {
  StrategyInputSchema,
  strategyInputSchema,
  strategyInputSchemaRequest,
  strategyInputSchemaResponse,
} from './StrategyInputSchema';
import {
  StrategyDraftConfigSchemaTrigger,
  strategyDraftConfigSchemaTrigger,
  strategyDraftConfigSchemaTriggerRequest,
  strategyDraftConfigSchemaTriggerResponse,
} from './StrategyDraftConfigSchemaTrigger';
import {
  DraftInboundEntry,
  draftInboundEntry,
  draftInboundEntryRequest,
  draftInboundEntryResponse,
} from './DraftInboundEntry';
import {
  StrategyDraftConfigSchemaObjective,
  strategyDraftConfigSchemaObjective,
  strategyDraftConfigSchemaObjectiveRequest,
  strategyDraftConfigSchemaObjectiveResponse,
} from './StrategyDraftConfigSchemaObjective';
import {
  StrategyAnalysisFieldSettingsSchema,
  strategyAnalysisFieldSettingsSchema,
  strategyAnalysisFieldSettingsSchemaRequest,
  strategyAnalysisFieldSettingsSchemaResponse,
} from './StrategyAnalysisFieldSettingsSchema';
import {
  StrategyManagedAgentOverridesSchema,
  strategyManagedAgentOverridesSchema,
  strategyManagedAgentOverridesSchemaRequest,
  strategyManagedAgentOverridesSchemaResponse,
} from './StrategyManagedAgentOverridesSchema';
import {
  DraftPursuit,
  draftPursuit,
  draftPursuitRequest,
  draftPursuitResponse,
} from './DraftPursuit';
import {
  StrategyCancellationSchema,
  strategyCancellationSchema,
  strategyCancellationSchemaRequest,
  strategyCancellationSchemaResponse,
} from './StrategyCancellationSchema';
import {
  DraftCompletion,
  draftCompletion,
  draftCompletionRequest,
  draftCompletionResponse,
} from './DraftCompletion';
import {
  DraftCompletionAction,
  draftCompletionAction,
  draftCompletionActionRequest,
  draftCompletionActionResponse,
} from './DraftCompletionAction';
import {
  DraftCompletionActionStep,
  draftCompletionActionStep,
  draftCompletionActionStepRequest,
  draftCompletionActionStepResponse,
} from './DraftCompletionActionStep';

/**
 * A complete authoring definition with explicit pending resource references.
 */
export interface StrategyDraftConfigSchema {
  /** Field mappings used to display labels and summary values for run history. */
  run_display?: StrategyRunDisplaySchema | null;
  /** Version of the automation configuration schema used by this document. */
  schema_version?: SchemaVersion;
  /** Whether to release eligible follow-up actions automatically after analysis finishes. */
  auto_acknowledge?: boolean;
  /** Whether merging keeps an earlier nonempty value when a later observation is empty. */
  merge_preserve_nonempty?: boolean;
  /** Named calculations built from run inputs, event data, or captured analysis. */
  computed_parameters?: ComputedParameterDefinition[];
  /** Maximum number of linked workflow levels allowed by this automation. */
  max_workflow_depth?: number | null;
  /** Select an optional datetime input and the first-outreach hours policy.

The override bypasses business and contact hours for the first scheduled
outreach only. Subsequent steps always use the normal cadence and hours.

Fields:
  scheduled_at_input: Declared datetime input whose normalized value supplies
    the first-outreach target. None leaves scheduling to the direct request.
  override_business_hours: Honor the requested first time even outside both
    business and contact hours; defaults to respecting those restrictions. */
  scheduling?: StrategySchedulingSchema;
  /** Ordered input definitions that specify what callers can supply to the automation. */
  inputs: StrategyInputSchema[];
  /** Rule defining how an event can start the automation. */
  trigger: StrategyDraftConfigSchemaTrigger;
  /** Automation entry rules for incoming calls or messages. */
  inbound_entries?: DraftInboundEntry[];
  /** Instructions or selected agent that define what outreach is meant to accomplish. */
  objective?: StrategyDraftConfigSchemaObjective | null;
  /** Channel-scoped labels survive agent changes and are frozen with each run. */
  analysis_field_settings?: StrategyAnalysisFieldSettingsSchema;
  /** Independent managed routing for Calls and Chats, including shared prompts. */
  managed_agent_overrides?: StrategyManagedAgentOverridesSchema;
  /** Preserve the full cadence and pending stop events during authoring. */
  pursuit: DraftPursuit;
  /** Opt-in alternatives for stopping the entire workflow, including its actions. */
  cancellation?: StrategyCancellationSchema;
  /** Preserve completion conditions and their existing timeout rules. */
  completion: DraftCompletion;
  /** Follow-up action that runs for the matching automation outcome. */
  completion_action?: DraftCompletionAction | null;
  /** Ordered follow-up actions that can run when the automation reaches a final outcome. */
  completion_actions?: DraftCompletionActionStep[];
}

export namespace StrategyDraftConfigSchema {
  export type Trigger = StrategyDraftConfigSchemaTrigger;
  export type Objective = StrategyDraftConfigSchemaObjective;
}

/**
 * Cast schema for the StrategyDraftConfigSchema model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyDraftConfigSchema = core.cast.identity<StrategyDraftConfigSchema>();

/**
 * Cast schema for mapping API responses to the StrategyDraftConfigSchema application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyDraftConfigSchemaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'run_display',
      'schema_version',
      'auto_acknowledge',
      'merge_preserve_nonempty',
      'computed_parameters',
      'max_workflow_depth',
      'scheduling',
      'inputs',
      'trigger',
      'inbound_entries',
      'objective',
      'analysis_field_settings',
      'managed_agent_overrides',
      'pursuit',
      'cancellation',
      'completion',
      'completion_action',
      'completion_actions',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      run_display:
        raw['run_display'] == null
          ? raw['run_display']
          : strategyRunDisplaySchemaResponse.parse(raw['run_display']),
      schema_version: raw['schema_version'],
      auto_acknowledge: raw['auto_acknowledge'],
      merge_preserve_nonempty: raw['merge_preserve_nonempty'],
      computed_parameters: Array.isArray(raw['computed_parameters'])
        ? (raw['computed_parameters'] as any[]).map((v: any) =>
            v == null ? v : computedParameterDefinitionResponse.parse(v),
          )
        : (raw['computed_parameters'] as any),
      max_workflow_depth: raw['max_workflow_depth'],
      scheduling:
        raw['scheduling'] == null
          ? raw['scheduling']
          : strategySchedulingSchemaResponse.parse(raw['scheduling']),
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) =>
            v == null ? v : strategyInputSchemaResponse.parse(v),
          )
        : (raw['inputs'] as any),
      trigger: raw['trigger'],
      inbound_entries: Array.isArray(raw['inbound_entries'])
        ? (raw['inbound_entries'] as any[]).map((v: any) =>
            v == null ? v : draftInboundEntryResponse.parse(v),
          )
        : (raw['inbound_entries'] as any),
      objective: raw['objective'],
      analysis_field_settings:
        raw['analysis_field_settings'] == null
          ? raw['analysis_field_settings']
          : strategyAnalysisFieldSettingsSchemaResponse.parse(raw['analysis_field_settings']),
      managed_agent_overrides:
        raw['managed_agent_overrides'] == null
          ? raw['managed_agent_overrides']
          : strategyManagedAgentOverridesSchemaResponse.parse(raw['managed_agent_overrides']),
      pursuit: raw['pursuit'] == null ? raw['pursuit'] : draftPursuitResponse.parse(raw['pursuit']),
      cancellation:
        raw['cancellation'] == null
          ? raw['cancellation']
          : strategyCancellationSchemaResponse.parse(raw['cancellation']),
      completion:
        raw['completion'] == null
          ? raw['completion']
          : draftCompletionResponse.parse(raw['completion']),
      completion_action:
        raw['completion_action'] == null
          ? raw['completion_action']
          : draftCompletionActionResponse.parse(raw['completion_action']),
      completion_actions: Array.isArray(raw['completion_actions'])
        ? (raw['completion_actions'] as any[]).map((v: any) =>
            v == null ? v : draftCompletionActionStepResponse.parse(v),
          )
        : (raw['completion_actions'] as any),
    };
  },
  ['inputs', 'trigger', 'pursuit', 'completion'],
);

/**
 * Cast schema for mapping the StrategyDraftConfigSchema application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyDraftConfigSchemaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      run_display:
        raw['run_display'] == null
          ? raw['run_display']
          : strategyRunDisplaySchemaRequest.parse(raw['run_display']),
      schema_version: raw['schema_version'],
      auto_acknowledge: raw['auto_acknowledge'],
      merge_preserve_nonempty: raw['merge_preserve_nonempty'],
      computed_parameters: Array.isArray(raw['computed_parameters'])
        ? (raw['computed_parameters'] as any[]).map((v: any) =>
            v == null ? v : computedParameterDefinitionRequest.parse(v),
          )
        : (raw['computed_parameters'] as any),
      max_workflow_depth: raw['max_workflow_depth'],
      scheduling:
        raw['scheduling'] == null
          ? raw['scheduling']
          : strategySchedulingSchemaRequest.parse(raw['scheduling']),
      inputs: Array.isArray(raw['inputs'])
        ? (raw['inputs'] as any[]).map((v: any) =>
            v == null ? v : strategyInputSchemaRequest.parse(v),
          )
        : (raw['inputs'] as any),
      trigger: raw['trigger'],
      inbound_entries: Array.isArray(raw['inbound_entries'])
        ? (raw['inbound_entries'] as any[]).map((v: any) =>
            v == null ? v : draftInboundEntryRequest.parse(v),
          )
        : (raw['inbound_entries'] as any),
      objective: raw['objective'],
      analysis_field_settings:
        raw['analysis_field_settings'] == null
          ? raw['analysis_field_settings']
          : strategyAnalysisFieldSettingsSchemaRequest.parse(raw['analysis_field_settings']),
      managed_agent_overrides:
        raw['managed_agent_overrides'] == null
          ? raw['managed_agent_overrides']
          : strategyManagedAgentOverridesSchemaRequest.parse(raw['managed_agent_overrides']),
      pursuit: raw['pursuit'] == null ? raw['pursuit'] : draftPursuitRequest.parse(raw['pursuit']),
      cancellation:
        raw['cancellation'] == null
          ? raw['cancellation']
          : strategyCancellationSchemaRequest.parse(raw['cancellation']),
      completion:
        raw['completion'] == null
          ? raw['completion']
          : draftCompletionRequest.parse(raw['completion']),
      completion_action:
        raw['completion_action'] == null
          ? raw['completion_action']
          : draftCompletionActionRequest.parse(raw['completion_action']),
      completion_actions: Array.isArray(raw['completion_actions'])
        ? (raw['completion_actions'] as any[]).map((v: any) =>
            v == null ? v : draftCompletionActionStepRequest.parse(v),
          )
        : (raw['completion_actions'] as any),
    };
  },
  ['inputs', 'trigger', 'pursuit', 'completion'],
);
