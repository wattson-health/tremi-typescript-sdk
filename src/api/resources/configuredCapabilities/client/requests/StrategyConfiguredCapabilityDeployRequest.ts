export interface StrategyConfiguredCapabilityDeployRequest {
  /** UUID of the saved, configured action or trigger. Obtain it from the configured capabilities list. */
  configured_capability_id: string;
  /** Version of the configured capability you reviewed. Supply it to stop deployment if another edit has changed the settings. */
  expected_version?: number;
}
