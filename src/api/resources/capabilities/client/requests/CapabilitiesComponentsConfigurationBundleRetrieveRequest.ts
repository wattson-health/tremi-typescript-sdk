export interface CapabilitiesComponentsConfigurationBundleRetrieveRequest {
  /** Provider's component key for this action or trigger. Use the key returned by component discovery. */
  component_key: string;
  /** Filter or resolve provider options using this organization-owned connection UUID. */
  connection: string;
  /** Registered Strategy capability adapter key. */
  provider: string;
  /** Exact provider component version to inspect. Omit it to use the default version offered by the catalog. */
  version: string;
  /** Provider-issued identifier for the configuration being edited. Forward the state returned by the previous configuration step when requesting dependent properties or options. */
  configuration_state_id?: string;
  /** JSON-encoded object of already configured capability properties. */
  configured_properties?: string;
}
