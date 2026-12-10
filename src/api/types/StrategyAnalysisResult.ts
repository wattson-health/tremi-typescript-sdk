import * as core from '../../core';
import {
  StrategyAnalysisResultChannelEnum,
  strategyAnalysisResultChannelEnum,
} from './StrategyAnalysisResultChannelEnum';
import { DefinitionsStatusEnum, definitionsStatusEnum } from './DefinitionsStatusEnum';
import {
  StrategyAnalysisParameter,
  strategyAnalysisParameter,
  strategyAnalysisParameterRequest,
  strategyAnalysisParameterResponse,
} from './StrategyAnalysisParameter';

/**
 * Conversation identity, discovery status and its corrected parameters.
 */
export interface StrategyAnalysisResult {
  /** UUID of the analysis result for this particular conversation. */
  id: string;
  /** UUID of this individual communication attempt. Use it to read the transcript or message content for that attempt. */
  communication_record_id: string;
  /** Stable key for the outreach step that owns this attempt or rule. */
  step_key: string;
  /** * `call` - call
   * `chat` - chat */
  channel: StrategyAnalysisResultChannelEnum;
  /** One-based number of this communication attempt within its dispatch. */
  attempt_number: number;
  /** Provider identifier for the Retell agent that will handle the selected channel. */
  agent_id: string;
  /** Numbered Retell agent version, when an explicit version is selected or recorded. */
  agent_version: number | null;
  /** Relative URL for reading the exact communication attempt identified by communication_record_id, including an earlier retry. */
  communication_record_url?: string;
  /** * `pending` - pending
   * `ready` - ready
   * `unavailable` - unavailable */
  definitions_status: DefinitionsStatusEnum;
  /** Whether these captured results supply inputs for follow-up actions. */
  supplies_action_inputs: boolean;
  /** Named values captured, merged or computed for this result. */
  parameters: StrategyAnalysisParameter[];
}

/**
 * Cast schema for the StrategyAnalysisResult model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const strategyAnalysisResult = core.cast.identity<StrategyAnalysisResult>();

/**
 * Cast schema for mapping API responses to the StrategyAnalysisResult application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const strategyAnalysisResultResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'communication_record_id',
      'step_key',
      'channel',
      'attempt_number',
      'agent_id',
      'agent_version',
      'communication_record_url',
      'definitions_status',
      'supplies_action_inputs',
      'parameters',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      communication_record_id: raw['communication_record_id'],
      step_key: raw['step_key'],
      channel: raw['channel'],
      attempt_number: raw['attempt_number'],
      agent_id: raw['agent_id'],
      agent_version: raw['agent_version'],
      communication_record_url: raw['communication_record_url'],
      definitions_status: raw['definitions_status'],
      supplies_action_inputs: raw['supplies_action_inputs'],
      parameters: Array.isArray(raw['parameters'])
        ? (raw['parameters'] as any[]).map((v: any) =>
            v == null ? v : strategyAnalysisParameterResponse.parse(v),
          )
        : (raw['parameters'] as any),
    };
  },
  [
    'id',
    'communication_record_id',
    'step_key',
    'channel',
    'attempt_number',
    'agent_id',
    'agent_version',
    'definitions_status',
    'supplies_action_inputs',
    'parameters',
  ],
);

/**
 * Cast schema for mapping the StrategyAnalysisResult application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const strategyAnalysisResultRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      communication_record_id: raw['communication_record_id'],
      step_key: raw['step_key'],
      channel: raw['channel'],
      attempt_number: raw['attempt_number'],
      agent_id: raw['agent_id'],
      agent_version: raw['agent_version'],
      communication_record_url: raw['communication_record_url'],
      definitions_status: raw['definitions_status'],
      supplies_action_inputs: raw['supplies_action_inputs'],
      parameters: Array.isArray(raw['parameters'])
        ? (raw['parameters'] as any[]).map((v: any) =>
            v == null ? v : strategyAnalysisParameterRequest.parse(v),
          )
        : (raw['parameters'] as any),
    };
  },
  [
    'id',
    'communication_record_id',
    'step_key',
    'channel',
    'attempt_number',
    'agent_id',
    'agent_version',
    'definitions_status',
    'supplies_action_inputs',
    'parameters',
  ],
);
