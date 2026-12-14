export interface PatchedPublicAutomationMetadataRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Organization-visible name for this Strategy blueprint. */
  name?: string;
  /** Optional explanation of the objective and intended use. */
  description?: string;
}
