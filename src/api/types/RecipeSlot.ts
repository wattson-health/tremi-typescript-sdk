import * as core from '../../core';
import { KindD4CEnum, kindD4CEnum } from './KindD4CEnum';
import {
  RecipeSlotProvider,
  recipeSlotProvider,
  recipeSlotProviderRequest,
  recipeSlotProviderResponse,
} from './RecipeSlotProvider';
import {
  RecipeSlotChannel,
  recipeSlotChannel,
  recipeSlotChannelRequest,
  recipeSlotChannelResponse,
} from './RecipeSlotChannel';
import {
  RecipeCapabilityDefinition,
  recipeCapabilityDefinition,
  recipeCapabilityDefinitionRequest,
  recipeCapabilityDefinitionResponse,
} from './RecipeCapabilityDefinition';

/**
 * A named resource selection supplied by each receiving organization.

connection_slot links provider-owned resources to another selected slot.
Component identity restricts event/action choices without copying credentials.
 */
export interface RecipeSlot {
  /** Stable machine-readable key referenced by related configuration or lookups. */
  key: string;
  /** Human-readable name shown beside this resource or choice. */
  label: string;
  kind: KindD4CEnum;
  /** Integration that owns the selected app, account or component. */
  provider?: RecipeSlotProvider;
  /** Identifier of the provider app or integration associated with the connection. */
  external_app_key?: string;
  /** Provider's stable identifier for the action or trigger component. */
  component_key?: string;
  /** Transport used for the communication, such as voice, AI text, SMS or email. */
  channel?: RecipeSlotChannel;
  /** Key of the setup slot supplying the account for this dependent resource. */
  connection_slot?: string;
  /** Setup slot whose selected Retell agent supplies compatible versions or tags. */
  agent_slot?: string;
  /** User-facing guidance shown beside the relevant configuration control. */
  help_text?: string;
  /** Field or resource definition used to validate the value and render its available choices. */
  definition?: RecipeCapabilityDefinition | null;
}

export namespace RecipeSlot {
  export type Provider = RecipeSlotProvider;
  export type Channel = RecipeSlotChannel;
}

/**
 * Cast schema for the RecipeSlot model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recipeSlot = core.cast.identity<RecipeSlot>();

/**
 * Cast schema for mapping API responses to the RecipeSlot application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recipeSlotResponse = core.cast.object(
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
    };
  },
  ['key', 'label', 'kind'],
);

/**
 * Cast schema for mapping the RecipeSlot application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recipeSlotRequest = core.cast.object(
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
    };
  },
  ['key', 'label', 'kind'],
);
