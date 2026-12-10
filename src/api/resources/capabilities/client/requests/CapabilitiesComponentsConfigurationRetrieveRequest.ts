export interface CapabilitiesComponentsConfigurationRetrieveRequest {
  /** Provider's component key for this action or trigger. Use the key returned by component discovery. */
  component_key: string;
  /** Registered Strategy capability adapter key. */
  provider: string;
  /** Exact provider component version to inspect. Omit it to use the default version offered by the catalog. */
  version: string;
  /** Filter or resolve provider options using this organization-owned connection UUID. */
  connection?: string;
}
