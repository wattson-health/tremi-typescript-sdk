export interface CapabilitiesComponentsPropertiesOptionsRetrieveRequest {
  /** Provider's component key for this action or trigger. Use the key returned by component discovery. */
  component_key: string;
  /** Name of the configurable property whose available choices you want to look up. Obtain it from component configuration. */
  property_key: string;
  /** Registered Strategy capability adapter key. */
  provider: string;
  /** Exact provider component version to inspect. Omit it to use the default version offered by the catalog. */
  version: string;
  /** Provider-issued identifier for the configuration being edited. Forward the state returned by the previous configuration step when requesting dependent properties or options. */
  configuration_state_id?: string;
  /** JSON-encoded object of already configured capability properties. */
  configured_properties?: string;
  /** Filter or resolve provider options using this organization-owned connection UUID. */
  connection?: string;
  /** Search text used to match the relevant automation, group, or app names. */
  search?: string;
}
