import { DraftPursuitStopConditionsItem } from './DraftPursuitStopConditionsItem';

/**
 * Any matching rule can stop remaining pursuit after completion is checked. Already-started attempts can finish. Independent actions and completion retain their own rules.
 */
export type DraftPursuitStopConditions = DraftPursuitStopConditionsItem[];
