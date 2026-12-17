import * as core from '../../core';
import { Type3F9Enum, type3F9Enum } from './Type3F9Enum';
import {
  DraftHttpOptions,
  draftHttpOptions,
  draftHttpOptionsRequest,
  draftHttpOptionsResponse,
} from './DraftHttpOptions';
import {
  DraftCompletionActionStepActionId,
  draftCompletionActionStepActionId,
  draftCompletionActionStepActionIdRequest,
  draftCompletionActionStepActionIdResponse,
} from './DraftCompletionActionStepActionId';
import {
  DraftCompletionActionStepSenderId,
  draftCompletionActionStepSenderId,
  draftCompletionActionStepSenderIdRequest,
  draftCompletionActionStepSenderIdResponse,
} from './DraftCompletionActionStepSenderId';
import {
  DraftCompletionActionStepTargetStrategyId,
  draftCompletionActionStepTargetStrategyId,
  draftCompletionActionStepTargetStrategyIdRequest,
  draftCompletionActionStepTargetStrategyIdResponse,
} from './DraftCompletionActionStepTargetStrategyId';
import {
  DraftCompletionActionStepRunWhen,
  draftCompletionActionStepRunWhen,
  draftCompletionActionStepRunWhenRequest,
  draftCompletionActionStepRunWhenResponse,
} from './DraftCompletionActionStepRunWhen';
import {
  StrategyActionFollowUpSchema,
  strategyActionFollowUpSchema,
  strategyActionFollowUpSchemaRequest,
  strategyActionFollowUpSchemaResponse,
} from './StrategyActionFollowUpSchema';
import {
  StrategyActionDelaySchema,
  strategyActionDelaySchema,
  strategyActionDelaySchemaRequest,
  strategyActionDelaySchemaResponse,
} from './StrategyActionDelaySchema';
import {
  StrategyActionRetryPolicySchema,
  strategyActionRetryPolicySchema,
  strategyActionRetryPolicySchemaRequest,
  strategyActionRetryPolicySchemaResponse,
} from './StrategyActionRetryPolicySchema';
import {
  DraftCompletionActionStepInputMappingValue,
  draftCompletionActionStepInputMappingValue,
  draftCompletionActionStepInputMappingValueRequest,
  draftCompletionActionStepInputMappingValueResponse,
} from './DraftCompletionActionStepInputMappingValue';
import {
  DraftCompletionActionStepBindingsValue,
  draftCompletionActionStepBindingsValue,
  draftCompletionActionStepBindingsValueRequest,
  draftCompletionActionStepBindingsValueResponse,
} from './DraftCompletionActionStepBindingsValue';

/**
 * Retain stable action step keys and inherited backward-reference checks.
 */
export interface DraftCompletionActionStep {
  type?: Type3F9Enum;
  /** Connection and request settings for an HTTP action. */
  http_request?: DraftHttpOptions | null;
  /** UUID of the saved configured capability to use. Required when type is capability. */
  action_id?: DraftCompletionActionStepActionId | null;
  /** Identifier of the authorized sender used for the selected channel. */
  sender_id?: DraftCompletionActionStepSenderId | null;
  /** Target automation UUID for a run_workflow action. You can save a draft target, but it must be enabled when the action runs. Map destination names to its published input contract. */
  target_strategy_id?: DraftCompletionActionStepTargetStrategyId | null;
  /** Map from automation inputs to the values read from the source event or run. */
  input_mapping?: Record<string, DraftCompletionActionStepInputMappingValue>;
  /** Action-scoped, nonrecursive aliases. Empty registries retain legacy field-local binding scope. A nonempty registry cannot be mixed with it. */
  bindings?: Record<string, DraftCompletionActionStepBindingsValue>;
  /** Whether to continue with later configured work when this action fails. */
  continue_on_error?: boolean;
  /** Whether the action is eligible when the workflow is unsuccessful. */
  run_on_workflow_failure?: boolean;
  /** Whether the action runs exclusively after an unsuccessful workflow. */
  run_only_on_workflow_failure?: boolean;
  /** Optional value condition evaluated for this action, such as a consent input. The action must also satisfy outcome, approval and prior-action checks. */
  run_when?: DraftCompletionActionStepRunWhen | null;
  /** Instructions for starting a follow-up run or continuing work after this action. */
  follow_up?: StrategyActionFollowUpSchema | null;
  /** Time to wait before the action first becomes eligible to run. */
  delay_before_action?: StrategyActionDelaySchema | null;
  /** Configure bounded exponential retries for a completion action.

Fields:
  max_attempts: Total action attempts, including the initial attempt.
  initial_delay_minutes: Delay before the first retry.
  backoff_multiplier: Multiplier applied after each failed attempt.
  max_delay_minutes: Upper bound for an individual retry delay. */
  retry_policy?: StrategyActionRetryPolicySchema;
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
}

export namespace DraftCompletionActionStep {
  export type ActionId = DraftCompletionActionStepActionId;
  export type SenderId = DraftCompletionActionStepSenderId;
  export type TargetStrategyId = DraftCompletionActionStepTargetStrategyId;
  export type RunWhen = DraftCompletionActionStepRunWhen;
}

/**
 * Cast schema for the DraftCompletionActionStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftCompletionActionStep = core.cast.identity<DraftCompletionActionStep>();

/**
 * Cast schema for mapping API responses to the DraftCompletionActionStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftCompletionActionStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'http_request',
      'action_id',
      'sender_id',
      'target_strategy_id',
      'input_mapping',
      'bindings',
      'continue_on_error',
      'run_on_workflow_failure',
      'run_only_on_workflow_failure',
      'run_when',
      'follow_up',
      'delay_before_action',
      'retry_policy',
      'key',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      http_request:
        raw['http_request'] == null
          ? raw['http_request']
          : draftHttpOptionsResponse.parse(raw['http_request']),
      action_id: raw['action_id'],
      sender_id: raw['sender_id'],
      target_strategy_id: raw['target_strategy_id'],
      input_mapping: raw['input_mapping'],
      bindings: raw['bindings'],
      continue_on_error: raw['continue_on_error'],
      run_on_workflow_failure: raw['run_on_workflow_failure'],
      run_only_on_workflow_failure: raw['run_only_on_workflow_failure'],
      run_when: raw['run_when'],
      follow_up:
        raw['follow_up'] == null
          ? raw['follow_up']
          : strategyActionFollowUpSchemaResponse.parse(raw['follow_up']),
      delay_before_action:
        raw['delay_before_action'] == null
          ? raw['delay_before_action']
          : strategyActionDelaySchemaResponse.parse(raw['delay_before_action']),
      retry_policy:
        raw['retry_policy'] == null
          ? raw['retry_policy']
          : strategyActionRetryPolicySchemaResponse.parse(raw['retry_policy']),
      key: raw['key'],
    };
  },
  ['key'],
);

/**
 * Cast schema for mapping the DraftCompletionActionStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftCompletionActionStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      http_request:
        raw['http_request'] == null
          ? raw['http_request']
          : draftHttpOptionsRequest.parse(raw['http_request']),
      action_id: raw['action_id'],
      sender_id: raw['sender_id'],
      target_strategy_id: raw['target_strategy_id'],
      input_mapping: raw['input_mapping'],
      bindings: raw['bindings'],
      continue_on_error: raw['continue_on_error'],
      run_on_workflow_failure: raw['run_on_workflow_failure'],
      run_only_on_workflow_failure: raw['run_only_on_workflow_failure'],
      run_when: raw['run_when'],
      follow_up:
        raw['follow_up'] == null
          ? raw['follow_up']
          : strategyActionFollowUpSchemaRequest.parse(raw['follow_up']),
      delay_before_action:
        raw['delay_before_action'] == null
          ? raw['delay_before_action']
          : strategyActionDelaySchemaRequest.parse(raw['delay_before_action']),
      retry_policy:
        raw['retry_policy'] == null
          ? raw['retry_policy']
          : strategyActionRetryPolicySchemaRequest.parse(raw['retry_policy']),
      key: raw['key'],
    };
  },
  ['key'],
);
