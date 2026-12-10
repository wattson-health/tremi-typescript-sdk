import * as core from '../../core';
import {
  AutotaskTaskNoteConfig,
  autotaskTaskNoteConfig,
  autotaskTaskNoteConfigRequest,
  autotaskTaskNoteConfigResponse,
} from './AutotaskTaskNoteConfig';
import {
  AutotaskCreateTicketConfig,
  autotaskCreateTicketConfig,
  autotaskCreateTicketConfigRequest,
  autotaskCreateTicketConfigResponse,
} from './AutotaskCreateTicketConfig';
import {
  AutotaskLoadAdditionalDataConfig,
  autotaskLoadAdditionalDataConfig,
  autotaskLoadAdditionalDataConfigRequest,
  autotaskLoadAdditionalDataConfigResponse,
} from './AutotaskLoadAdditionalDataConfig';

/**
 * Validate the Strategy copy of the accepted Autotask API configuration.
 */
export interface ApiConfigValidator {
  /** Legacy chat-to-task-note settings retained for existing Autotask integrations. */
  create_task_note_from_retell_chat?: AutotaskTaskNoteConfig | null;
  /** Connection-level defaults and mapping rules for the Autotask ticket action. */
  create_ticket?: AutotaskCreateTicketConfig | null;
  /** Legacy mapping-file settings retained for compatibility with existing connection data. */
  load_additional_data?: AutotaskLoadAdditionalDataConfig | null;
}

/**
 * Cast schema for the ApiConfigValidator model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const apiConfigValidator = core.cast.identity<ApiConfigValidator>();

/**
 * Cast schema for mapping API responses to the ApiConfigValidator application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const apiConfigValidatorResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'create_task_note_from_retell_chat',
    'create_ticket',
    'load_additional_data',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    create_task_note_from_retell_chat:
      raw['create_task_note_from_retell_chat'] == null
        ? raw['create_task_note_from_retell_chat']
        : autotaskTaskNoteConfigResponse.parse(raw['create_task_note_from_retell_chat']),
    create_ticket:
      raw['create_ticket'] == null
        ? raw['create_ticket']
        : autotaskCreateTicketConfigResponse.parse(raw['create_ticket']),
    load_additional_data:
      raw['load_additional_data'] == null
        ? raw['load_additional_data']
        : autotaskLoadAdditionalDataConfigResponse.parse(raw['load_additional_data']),
  };
}, []);

/**
 * Cast schema for mapping the ApiConfigValidator application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const apiConfigValidatorRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    create_task_note_from_retell_chat:
      raw['create_task_note_from_retell_chat'] == null
        ? raw['create_task_note_from_retell_chat']
        : autotaskTaskNoteConfigRequest.parse(raw['create_task_note_from_retell_chat']),
    create_ticket:
      raw['create_ticket'] == null
        ? raw['create_ticket']
        : autotaskCreateTicketConfigRequest.parse(raw['create_ticket']),
    load_additional_data:
      raw['load_additional_data'] == null
        ? raw['load_additional_data']
        : autotaskLoadAdditionalDataConfigRequest.parse(raw['load_additional_data']),
  };
}, []);
