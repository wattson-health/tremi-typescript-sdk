export interface StrategyTestPreview {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Omit for the selected input fields. Supply values by input key to review the actual send. Omitted optional inputs use the saved defaults. */
  inputs?: Record<string, unknown>;
  /** Stable key of the selected communication. */
  pursuit_step_key: string;
  /** Reviewed draft revision, including zero. Requires Read / Run / Create. Omit for a published test. */
  expected_draft_revision?: number;
  /** Reviewed current publication. Omit for a draft test. A newer publication invalidates this selection. */
  expected_published_version?: number;
  /** Required only for an initial saved configuration with no shared draft or publication. Use the automation version alongside the draft revision. */
  expected_initial_version?: number;
}
