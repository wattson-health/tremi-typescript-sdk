import * as core from '../../core';
import { KindD4CEnum, kindD4CEnum } from './KindD4CEnum';
import {
  DraftSetupResourceProvider,
  draftSetupResourceProvider,
  draftSetupResourceProviderRequest,
  draftSetupResourceProviderResponse,
} from './DraftSetupResourceProvider';
import {
  DraftSetupResourceChannel,
  draftSetupResourceChannel,
  draftSetupResourceChannelRequest,
  draftSetupResourceChannelResponse,
} from './DraftSetupResourceChannel';
import {
  RecipeCapabilityDefinition,
  recipeCapabilityDefinition,
  recipeCapabilityDefinitionRequest,
  recipeCapabilityDefinitionResponse,
} from './RecipeCapabilityDefinition';
import {
  DraftSetupResourceChoice,
  draftSetupResourceChoice,
  draftSetupResourceChoiceRequest,
  draftSetupResourceChoiceResponse,
} from './DraftSetupResourceChoice';
import {
  DraftSetupResourceErrorCode,
  draftSetupResourceErrorCode,
  draftSetupResourceErrorCodeRequest,
  draftSetupResourceErrorCodeResponse,
} from './DraftSetupResourceErrorCode';

/**
 * An independent workflow-local definition and its receiving-org choice.
 */
export interface DraftSetupResource {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  kind: KindD4CEnum;
  /** Integration that owns the selected app, account or component. */
  provider?: DraftSetupResourceProvider;
  /** Identifier of the provider app or integration associated with the connection. */
  external_app_key?: string;
  /** Provider's stable identifier for the action or trigger component. */
  component_key?: string;
  /** Transport used for the communication, such as voice, AI text, SMS or email. */
  channel?: DraftSetupResourceChannel;
  /** Key of the setup slot supplying the account for this dependent resource. */
  connection_slot?: string;
  /** Setup slot whose selected Retell agent supplies compatible versions or tags. */
  agent_slot?: string;
  /** User-facing guidance shown beside the relevant configuration control. */
  help_text?: string;
  /** Field or resource definition used to validate the value and render its available choices. */
  definition?: RecipeCapabilityDefinition | null;
  /** Selected option from the configured set of valid values. */
  choice?: DraftSetupResourceChoice;
  /** Machine-readable classification of the operation's latest error, when available. */
  error_code?: DraftSetupResourceErrorCode;
}

export namespace DraftSetupResource {
  export type Provider = DraftSetupResourceProvider;
  export type Channel = DraftSetupResourceChannel;
  export type Choice = DraftSetupResourceChoice;
  export type ErrorCode = DraftSetupResourceErrorCode;
}

/**
 * Cast schema for the DraftSetupResource model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftSetupResource = core.cast.identity<DraftSetupResource>();

/**
 * Cast schema for mapping API responses to the DraftSetupResource application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftSetupResourceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'key',
      'label',
      'kind',
      'provider',
      'external_app_key',
      'component_key',
      'channel',
      'connection_slot',
      'agent_slot',
      'help_text',
      'definition',
      'choice',
      'error_code',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      key: raw['key'],
      label: raw['label'],
      kind: raw['kind'],
      provider: raw['provider'],
      external_app_key: raw['external_app_key'],
      component_key: raw['component_key'],
      channel: raw['channel'],
      connection_slot: raw['connection_slot'],
      agent_slot: raw['agent_slot'],
      help_text: raw['help_text'],
      definition:
        raw['definition'] == null
          ? raw['definition']
          : recipeCapabilityDefinitionResponse.parse(raw['definition']),
      choice: raw['choice'],
      error_code: raw['error_code'],
    };
  },
  ['key', 'label', 'kind'],
);

/**
 * Cast schema for mapping the DraftSetupResource application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftSetupResourceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      key: raw['key'],
      label: raw['label'],
      kind: raw['kind'],
      provider: raw['provider'],
      external_app_key: raw['external_app_key'],
      component_key: raw['component_key'],
      channel: raw['channel'],
      connection_slot: raw['connection_slot'],
      agent_slot: raw['agent_slot'],
      help_text: raw['help_text'],
      definition:
        raw['definition'] == null
          ? raw['definition']
          : recipeCapabilityDefinitionRequest.parse(raw['definition']),
      choice: raw['choice'],
      error_code: raw['error_code'],
    };
  },
  ['key', 'label', 'kind'],
);
