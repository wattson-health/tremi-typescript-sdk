export interface StrategyTestDispatch {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Caller-scoped retry key of 1 to 255 characters. Reuse only for an identical test. */
  'Idempotency-Key': string;
  /** Values by input key from the reviewed preview. Use an empty object if all fields have defaults. */
  inputs: Record<string, unknown>;
  /** Stable key of the selected communication. */
  pursuit_step_key: string;
  /** Reviewed draft revision, including zero. Requires Read / Run / Create. Omit for a published test. */
  expected_draft_revision?: number;
  /** Reviewed current publication. Omit for a draft test. A newer publication invalidates this selection. */
  expected_published_version?: number;
  /** Required only for an initial saved configuration with no shared draft or publication. Use the automation version alongside the draft revision. */
  expected_initial_version?: number;
  /** Digest returned by the rendered preview. Refresh the preview when values, sender or content change. */
  expected_preview_digest: string;
}
