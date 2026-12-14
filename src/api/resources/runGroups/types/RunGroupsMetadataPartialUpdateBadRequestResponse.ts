import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RunGroupsMetadataPartialUpdateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
