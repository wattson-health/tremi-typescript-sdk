export interface StrategyActivationRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Reviewed version to compare with the saved resource before applying the operation. */
  expected_version?: number;
  /** Map each configured capability ID to its version from activation preflight. Pass the reviewed versions to detect changes before enabling the automation. */
  dependency_versions?: Record<string, number>;
}
