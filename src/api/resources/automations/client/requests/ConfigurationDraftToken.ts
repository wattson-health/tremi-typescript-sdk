export interface ConfigurationDraftToken {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Copy draft_revision from the configuration you reviewed. If someone saves another edit first, refresh the draft and review the changes before submitting again. */
  expected_draft_revision: number;
}
