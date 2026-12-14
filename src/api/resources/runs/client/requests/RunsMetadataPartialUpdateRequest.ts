import {
  PatchedRunMetadataPatch,
  patchedRunMetadataPatch,
} from '../../../../types/PatchedRunMetadataPatch';

export interface RunsMetadataPartialUpdateRequest {
  /** UUID of the automation run. Use the id returned when you start or list runs, or the run_id from a batch row. */
  run_id: string;
  body: PatchedRunMetadataPatch;
}
