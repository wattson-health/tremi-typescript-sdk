import {
  PatchedRunMetadataPatch,
  patchedRunMetadataPatch,
} from '../../../../types/PatchedRunMetadataPatch';

export interface RunGroupsMetadataPartialUpdateRequest {
  /** UUID of the run group. Use the group_id returned by batch submission or the id from the run group list. */
  group_id: string;
  body: PatchedRunMetadataPatch;
}
