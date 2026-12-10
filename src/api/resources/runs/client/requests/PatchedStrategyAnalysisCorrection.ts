import {
  StrategyAnalysisChange,
  strategyAnalysisChange,
} from '../../../../types/StrategyAnalysisChange';
import {
  StrategyAnalysisAddition,
  strategyAnalysisAddition,
} from '../../../../types/StrategyAnalysisAddition';
import {
  StrategyMergedAnalysisAddition,
  strategyMergedAnalysisAddition,
} from '../../../../types/StrategyMergedAnalysisAddition';

export interface PatchedStrategyAnalysisCorrection {
  /** UUID of the automation run. Use the id returned when you start or list runs, or the run_id from a batch row. */
  run_id: string;
  /** Revision of the visible analysis. Send the current revision with a correction to avoid overwriting later changes. */
  analysis_revision?: number;
  /** Revision of the run's review acknowledgment. Send the value from the current analysis to protect against stale edits and actions. */
  acknowledgment_revision?: number;
  /** Existing captured or computed values to update in this correction. */
  changes?: StrategyAnalysisChange[];
  /** New analysis fields to save together with this correction. */
  additions?: StrategyAnalysisAddition[];
  /** Corrections applied to existing fields in the merged result. */
  merged_changes?: StrategyAnalysisChange[];
  /** New fields to add to the merged workflow results. */
  merged_additions?: StrategyMergedAnalysisAddition[];
  /** Corrections to values produced by the run's configured calculations. */
  computed_changes?: StrategyAnalysisChange[];
}
