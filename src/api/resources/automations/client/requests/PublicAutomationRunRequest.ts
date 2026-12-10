export interface PublicAutomationRunRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Stable retry key of 1 to 255 characters. Reuse it with the same inputs, timing, and metadata. */
  'Idempotency-Key': string;
  /** Values keyed by declared automation input names. Use the selected automation's input types and requiredness. */
  inputs: Record<string, unknown>;
  /** Optional string pairs attached to this run for lookup or use as external references. */
  metadata?: Record<string, string>;
  /** Future first-outreach time with an explicit timezone offset. Use the designated input instead when the workflow config selects one. */
  scheduled_at?: string | null;
}
