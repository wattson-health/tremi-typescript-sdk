import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RunsMetadataPartialUpdateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
