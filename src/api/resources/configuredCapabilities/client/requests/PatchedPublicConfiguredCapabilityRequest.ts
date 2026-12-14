import {
  PublicConfiguredCapabilityKindEnum,
  publicConfiguredCapabilityKindEnum,
} from '../../../../types/PublicConfiguredCapabilityKindEnum';

export interface PatchedPublicConfiguredCapabilityRequest {
  /** UUID of the saved, configured action or trigger. Obtain it from the configured capabilities list. */
  configured_capability_id: string;
  /** Authorized provider account used by this capability. */
  connection?: string;
  /** Organization-visible name used in Strategy capability selectors. */
  name?: string;
  /** Optional explanation of the external event or action. */
  description?: string;
  /**
   * * `event` - Event
   * * `action` - Action
   */
  kind?: PublicConfiguredCapabilityKindEnum;
  /** Provider-stable application identifier. */
  app_key?: string;
  /** Provider application display name captured during authoring. */
  app_name?: string;
  /** Provider-stable event or action component identifier. */
  component_key?: string;
  /** Provider component display name captured during authoring. */
  component_name?: string;
  /** Exact provider component version configured for deployment. */
  component_version?: string;
  /** Values supplied for the selected component's configurable properties. */
  configured_properties?: Record<string, unknown>;
  /** Display labels saved for the selected option values. */
  configured_property_labels?: Record<string, string>;
  /** Provider state token that links dependent option lookups to the configuration being edited. */
  configuration_state_id?: string;
}
