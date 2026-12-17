import { DraftCompletionConditionsItem } from './DraftCompletionConditionsItem';

/**
 * Any one supported condition completes the objective. With no completion conditions, completion follows the pursuit outcome. Tremi checks completion before pursuit stop. SMS replies and incoming receipts belong in pursuit stop.
 */
export type DraftCompletionConditions = DraftCompletionConditionsItem[];
