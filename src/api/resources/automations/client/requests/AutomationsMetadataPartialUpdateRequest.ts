import {
  PatchedRunMetadataPatch,
  patchedRunMetadataPatch,
} from '../../../../types/PatchedRunMetadataPatch';

export interface AutomationsMetadataPartialUpdateRequest {
  /** UUID of the automation. Use the id returned when you list or create automations. */
  automation_id: string;
  body: PatchedRunMetadataPatch;
}
