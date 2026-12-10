export interface ConfigurationPublicationRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Copy draft_revision from the configuration you reviewed. If someone saves another edit first, refresh the draft and review the changes before submitting again. */
  expected_draft_revision: number;
  /** Generate a UUID for this publication. If a response is lost, retry the same publication with the same UUID to retrieve its outcome. Use a new UUID for a different publication. */
  idempotency_key: string;
  /** True enables the automation during successful publication after its activation checks pass. An already enabled automation stays enabled. False, the default, publishes while retaining the current enabled or disabled state. Failed activation leaves the previous published configuration in place. */
  activate?: boolean;
  /** Optional map with configured capability UUIDs as keys and their reviewed positive integer versions as values. When supplied, cover the dependencies reported by preflight. An omitted map leaves publication to run its normal dependency and readiness checks without a caller-supplied version comparison. */
  dependency_versions?: Record<string, number>;
}
