import { Status082Enum, status082Enum } from '../../../../types/Status082Enum';

export interface PatchedPublicAutomationMetadata {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  /** Stable UUID for this Strategy resource. */
  id?: string;
  /** Organization-visible name for this Strategy blueprint. */
  name?: string;
  /** Optional explanation of the objective and intended use. */
  description?: string;
  /**
   * * `draft` - Draft
   * * `activating` - Activating
   * * `enabled` - Enabled
   * * `activation_failed` - Activation failed
   * * `archived` - Archived
   */
  status?: Status082Enum;
  /** Monotonic executable-config version managed by StrategyManager. */
  version?: number;
}
