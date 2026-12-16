export interface ConfiguredCapabilitiesRetrieveRequest {
  /** UUID of the saved, configured action or trigger. Obtain it from the configured capabilities list. */
  configured_capability_id: string;
  /** Resolve the saved component's current input fields. Omit to read saved metadata only. */
  include_input_contract?: boolean;
}
