export interface AutomationsActivationPreflightRetrieveRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Revision of the draft being reviewed. Use draft_revision from the last configuration read to detect intervening edits. */
  expected_draft_revision?: number;
}
